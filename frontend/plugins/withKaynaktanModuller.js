// APPSTORE-ON-KONTROL-2026-12-11: hazır derlenmiş expo-image çatısındaki SDWebImage
// gizlilik dosyası (PrivacyInfo.xcprivacy) taşımıyor (build 35 arşivinde yok) → ITMS-91061 riski.
// Expo modüllerini kaynaktan derleyince SDWebImage podu kendi gizlilik dosyasını getirir.
// ios/ klasörü depoda olmadığı için ayar prebuild'de buradan yazılır (ios/Podfile:23 okur).
const { withPodfileProperties } = require("@expo/config-plugins");

module.exports = function withKaynaktanModuller(config) {
  return withPodfileProperties(config, (c) => {
    c.modResults.EXPO_USE_PRECOMPILED_MODULES = "false";
    return c;
  });
};
