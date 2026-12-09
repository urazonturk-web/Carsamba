#!/bin/bash
# V.A.R. denemesi simülatör derlemesi. Kaynak dosyalar DEĞİŞTİRİLMEZ: bayraklar yalnız bu xcodebuild
# sürecinin ortam değişkenleriyle (EXPO_PUBLIC_VAR_MASA=1, EXPO_PUBLIC_VAR_OTO=1) pakete girer.
set -e
cd /Users/bekirurazonturk/Projeler/Carsamba/frontend
S=$1
D=BA7ED582-1D53-41CA-A994-C2C712CACB73
(cd ios && EXPO_PUBLIC_VAR_MASA=1 EXPO_PUBLIC_VAR_OTO=${VAR_OTO:-1} xcodebuild -workspace frontend.xcworkspace -scheme frontend -configuration Release -sdk iphonesimulator -destination "id=$D" -derivedDataPath ~/Library/Developer/Xcode/DerivedData/carsamba-sim build -quiet > $S/build.log 2>&1) ; echo build=$?
APP=~/Library/Developer/Xcode/DerivedData/carsamba-sim/Build/Products/Release-iphonesimulator/frontend.app
# Pakette bayrak gerçekten açık mı? (var.ts → "var t=!0,n=..." beklenir)
grep -o 'var t=![01],n=[^,]*,i=50,u=40' $APP/main.jsbundle || echo "bayrak deseni bulunamadi"
git status --porcelain src app
xcrun simctl terminate $D com.urazonturk.carsamba || true
xcrun simctl install $D $APP
xcrun simctl launch $D com.urazonturk.carsamba
