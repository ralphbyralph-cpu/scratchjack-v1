const { withXcodeProject } = require('expo/config-plugins');

/**
 * Disable Xcode "User Script Sandboxing" (ENABLE_USER_SCRIPT_SANDBOXING = NO).
 *
 * React Native's build script phases (JS bundling, Hermes, codegen) read/write
 * files outside the sandbox. With sandboxing ON (Xcode's default for new projects)
 * the build fails with: "Sandbox: node(...) deny(1) file-read-data / file-write-create".
 * Codifying it here means every `expo prebuild` keeps the fix instead of resetting it.
 */
module.exports = function withDisableScriptSandboxing(config) {
  return withXcodeProject(config, (cfg) => {
    const project = cfg.modResults;
    const configurations = project.pbxXCBuildConfigurationSection();
    for (const key of Object.keys(configurations)) {
      const entry = configurations[key];
      if (entry && typeof entry === 'object' && entry.buildSettings) {
        entry.buildSettings.ENABLE_USER_SCRIPT_SANDBOXING = 'NO';
      }
    }
    return cfg;
  });
};
