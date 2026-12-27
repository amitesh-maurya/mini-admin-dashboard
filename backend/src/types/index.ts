import { Request } from 'express';

export type Role = 'admin' | 'user';

/** Payload stored inside refresh token JWT */
export interface RefreshTokenPayload {
  id: string;
  tokenVersion: number;
  iat?: number;
  exp?: number;
}

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: Role;
    tokenVersion: number;
  };
}

export type ProjectStatus = 'pending' | 'in-progress' | 'completed' | 'on-hold';
