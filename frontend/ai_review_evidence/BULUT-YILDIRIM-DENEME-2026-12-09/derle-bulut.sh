#!/bin/bash
# Bulutlu kule yıldırım denemesi simülatör derlemesi. Kaynak dosyalar DEĞİŞTİRİLMEZ: bayraklar yalnız bu xcodebuild
# sürecinin ortam değişkenleriyle (EXPO_PUBLIC_BULUT=1, EXPO_PUBLIC_BULUT_OTO=1) pakete girer.
set +e
cd /Users/bekirurazonturk/Projeler/Carsamba/frontend
S=${1:-/tmp}
D=BA7ED582-1D53-41CA-A994-C2C712CACB73
(cd ios && EXPO_PUBLIC_BULUT=1 EXPO_PUBLIC_BULUT_OTO=${BULUT_OTO:-1} xcodebuild -workspace frontend.xcworkspace -scheme frontend -configuration Release -sdk iphonesimulator -destination "id=$D" -derivedDataPath ~/Library/Developer/Xcode/DerivedData/carsamba-sim build -quiet > $S/build.log 2>&1) ; echo build=$?
APP=~/Library/Developer/Xcode/DerivedData/carsamba-sim/Build/Products/Release-iphonesimulator/frontend.app
# Pakette bayrak gerçekten açık mı? ("Bulutlu çatı" ve "EXPO_PUBLIC_BULUT" yerine sabit !0 beklenir)
grep -c "EXPO_PUBLIC_BULUT" $APP/main.jsbundle || true
grep -o '.\{60\}Yıldırım .\{40\}' $APP/main.jsbundle | head -2 || true
git status --porcelain src app
xcrun simctl terminate $D com.urazonturk.carsamba || true
xcrun simctl install $D $APP
