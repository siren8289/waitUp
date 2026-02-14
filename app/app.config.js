export default {
  name: "WaitUp",
  slug: "waitup",
  scheme: "waitup",
  version: "1.0.0",
  orientation: "portrait",
  userInterfaceStyle: "automatic",
  splash: { resizeMode: "contain", backgroundColor: "#ffffff" },
  assetBundlePatterns: ["**/*"],
  ios: { supportsTablet: true, bundleIdentifier: "com.waitup.app" },
  android: { adaptiveIcon: { backgroundColor: "#ffffff" }, package: "com.waitup.app" },
  plugins: [["expo-router", { root: "./app" }], "expo-asset"],
  experiments: { typedRoutes: true },
};
