export default {
  expo: {
    name: "TasteSphere",
    slug: "taste-sphere",
    scheme: "taste-sphere",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#003366"
    },
    assetBundlePatterns: [
      "**/*"
    ],
    ios: {
      supportsTablet: true
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#003366"
      }
    },
    web: {
      favicon: "./assets/favicon.png"
    }
  }
};
