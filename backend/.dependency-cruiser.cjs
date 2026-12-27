/** Architecture rules, checked by the `arch` script. @type {import("dependency-cruiser").IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      comment: 'Modules that import each other cannot be understood, tested or moved alone.',
      severity: 'error',
      from: {},
      to: { circular: true, viaOnly: { dependencyTypesNot: ['type-only'] } },
    },
    {
      name: 'no-tests-in-product',
      comment: 'Product code must not import test code.',
      severity: 'error',
      from: { pathNot: '(^|/)(tests?|__tests__|__mocks__|e2e)/|\\.(test|spec)\\.[cm]?[jt]sx?$' },
      to: { path: '(^|/)(tests?|__tests__|__mocks__|e2e)/|\\.(test|spec)\\.[cm]?[jt]sx?$', pathNot: 'node_modules' },
    },
    {
      name: 'services-do-not-use-http-layer',
      comment: 'Business logic must work without the web server.',
      severity: 'error',
      from: { path: '(^|/)(services)/' },
      to: { path: '(^|/)(routes|controllers)/', pathNot: 'node_modules' },
    },
    {
      name: 'data-layer-is-the-lowest',
      comment: 'Models and repositories must not depend on the code that uses them.',
      severity: 'error',
      from: { path: '(^|/)(models)/' },
      to: { path: '(^|/)(routes|controllers|services)/', pathNot: 'node_modules' },
    },
    // Add the rules of this project here, for example which feature or build variant may not use another one.
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '(^|/)(node_modules|dist|build|coverage|\\.next|android|ios)/' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
  },
};
