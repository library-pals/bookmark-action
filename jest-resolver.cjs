/* global module */
// @actions/* (and their @octokit/* dependencies) only publish ESM `import`
// exports, so let Jest resolve them with that condition. Babel transforms them.
const esmOnlyScopes = /^@(actions|octokit)\//;

module.exports = (request, options) =>
  options.defaultResolver(request, {
    ...options,
    conditions: esmOnlyScopes.test(request)
      ? [...(options.conditions ?? []), "import"]
      : options.conditions,
  });
