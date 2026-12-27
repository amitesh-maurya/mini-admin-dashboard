import { test } from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import type { Response } from 'express';
import type { AuthRequest } from '../types/index.js';

process.env.JWT_SECRET = 'test-access-secret';
process.env.JWT_REFRESH_SECRET = 'test-refresh-secret';

// Imported lazily: token.ts reads the secrets when it is first loaded.
const load = () => import('./auth.middleware.js');

const payload = { id: 'u1', email: 'u1@example.com', role: 'user', tokenVersion: 0 };

const run = (
  middleware: (req: AuthRequest, res: Response, next: () => void) => void,
  req: Partial<AuthRequest>,
) => {
  const result = { status: 0, nextCalled: false, req: req as AuthRequest };
  const res = {
    status(code: number) {
      result.status = code;
      return res;
    },
    json() {
      return res;
    },
  };
  middleware(result.req, res as unknown as Response, () => {
    result.nextCalled = true;
  });
  return result;
};

const withBearer = (token: string): Partial<AuthRequest> => ({
  headers: { authorization: `Bearer ${token}` },
});

test('authenticate rejects a request with no token', async () => {
  const { authenticate } = await load();
  const result = run(authenticate, { headers: {} });
  assert.equal(result.status, 401);
  assert.equal(result.nextCalled, false);
});

test('authenticate rejects a malformed token', async () => {
  const { authenticate } = await load();
  const result = run(authenticate, withBearer('not-a-jwt'));
  assert.equal(result.status, 401);
  assert.equal(result.nextCalled, false);
});

test('authenticate rejects a token signed with another secret', async () => {
  const { authenticate } = await load();
  const result = run(authenticate, withBearer(jwt.sign(payload, 'someone-elses-secret')));
  assert.equal(result.status, 401);
  assert.equal(result.nextCalled, false);
});

test('authenticate rejects a refresh token used as an access token', async () => {
  const { authenticate } = await load();
  const refresh = jwt.sign({ id: 'u1', tokenVersion: 0 }, 'test-refresh-secret');
  const result = run(authenticate, withBearer(refresh));
  assert.equal(result.status, 401);
  assert.equal(result.nextCalled, false);
});

test('authenticate rejects an expired token', async () => {
  const { authenticate } = await load();
  const expired = jwt.sign(payload, 'test-access-secret', { expiresIn: -10 });
  const result = run(authenticate, withBearer(expired));
  assert.equal(result.status, 401);
  assert.equal(result.nextCalled, false);
});

test('authenticate rejects an unsigned token', async () => {
  const { authenticate } = await load();
  const unsigned = jwt.sign(payload, '', { algorithm: 'none' });
  const result = run(authenticate, withBearer(unsigned));
  assert.equal(result.status, 401);
  assert.equal(result.nextCalled, false);
});

test('authenticate accepts a valid token and sets req.user', async () => {
  const { authenticate } = await load();
  const result = run(authenticate, withBearer(jwt.sign(payload, 'test-access-secret')));
  assert.equal(result.nextCalled, true);
  assert.equal(result.req.user?.id, 'u1');
  assert.equal(result.req.user?.role, 'user');
});

test('isAdmin rejects a non-admin and an unauthenticated request', async () => {
  const { isAdmin } = await load();
  const asUser = run(isAdmin, { user: { ...payload, role: 'user' } });
  assert.equal(asUser.status, 403);
  assert.equal(asUser.nextCalled, false);

  const anonymous = run(isAdmin, {});
  assert.equal(anonymous.status, 401);
  assert.equal(anonymous.nextCalled, false);
});

test('isAdmin lets an admin through', async () => {
  const { isAdmin } = await load();
  assert.equal(run(isAdmin, { user: { ...payload, role: 'admin' } }).nextCalled, true);
});

test('isSelfOrAdmin rejects another user', async () => {
  const { isSelfOrAdmin } = await load();
  const result = run(isSelfOrAdmin, { user: { ...payload, role: 'user' }, params: { id: 'u2' } });
  assert.equal(result.status, 403);
  assert.equal(result.nextCalled, false);
});

test('isSelfOrAdmin allows the owner and an admin', async () => {
  const { isSelfOrAdmin } = await load();
  const owner = run(isSelfOrAdmin, { user: { ...payload, role: 'user' }, params: { id: 'u1' } });
  assert.equal(owner.nextCalled, true);

  const admin = run(isSelfOrAdmin, { user: { ...payload, role: 'admin' }, params: { id: 'u2' } });
  assert.equal(admin.nextCalled, true);
});
