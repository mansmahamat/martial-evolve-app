const { withNativeWind } = require('nativewind/metro');
const {
  getSentryExpoConfig
} = require("@sentry/react-native/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getSentryExpoConfig(__dirname);
config.resolver.unstable_enablePackageExports = false; // https://github.com/supabase/supabase-js/issues/1400

module.exports = withNativeWind(config, { input: './src/global.css' });