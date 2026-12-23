#!/usr/bin/env python3
"""Açık kaynak lisans metinlerini Settings.bundle'a yazar (Ayarlar > Byzantion).

Kullanım (frontend/ içinde, pod install sonrası):
  npx expo export:embed --platform ios --dev false --entry-file node_modules/expo-router/entry.js \
    --bundle-output /tmp/b.js --sourcemap-output /tmp/b.map
  python3 scripts/lisans-topla.py /tmp/b.map
Paket eklenince/çıkınca yeniden çalıştır. Metni bulunamayan paket varsa hata verir.
"""
import json, os, plistlib, re, sys

PODS = "ios/Pods"
BASLIK = f"{PODS}/ReactNativeDependencies/Headers"
CIKTI = "modules/byzantion-gamecenter/ios/Settings.bundle"
# Kendi LICENSE dosyası olmayan npm paketi -> metni alınan üst proje (package.json'ları MIT)
UST = {"@react-native/": "react-native", "expo-router": "expo", "standard-navigation": "expo", "metro-runtime": "react-native"}


def oku(p):
    return open(p, encoding="utf-8").read().strip()


def npm_paketleri(harita):
    yollar = set()

    def gez(m):
        for k in m.get("sources") or []:
            for e in re.finditer(r"node_modules/((?:@[^/]+/)?[^/]+)/(?!.*node_modules/)", k or ""):
                yollar.add(k[k.index("node_modules/"):e.end(1)])
        for s in m.get("sections", []):
            gez(s["map"])

    gez(json.load(open(harita)))
    return sorted(yollar)


def npm_lisans(yol):
    ad = yol.rsplit("node_modules/", 1)[1]
    dosya = next((f for f in sorted(os.listdir(yol)) if re.match(r"(licen[sc]e|copying)", f, re.I)), None)
    if dosya:
        return ad, oku(f"{yol}/{dosya}")
    ust = next((v for k, v in UST.items() if ad.startswith(k)), None)
    assert ust and json.load(open(f"{yol}/package.json")).get("license") == "MIT", f"lisans metni yok: {ad}"
    dosya = next(f for f in os.listdir(f"node_modules/{ust}") if re.match(r"licen[sc]e", f, re.I))
    return ad, oku(f"node_modules/{ust}/{dosya}")


def yorum(p):
    """Başlık dosyasının başındaki // yorum bloğu."""
    b = []
    for s in open(p, encoding="utf-8"):
        if not s.startswith("//"):
            break
        b.append(re.sub(r"^// ?", "", s.rstrip()))
    return "\n".join(b).strip()


def main(harita):
    kayit = []
    pods = plistlib.load(open(f"{PODS}/Target Support Files/Pods-frontend/Pods-frontend-acknowledgements.plist", "rb"))
    kayit += [(g["Title"], g["FooterText"].strip()) for g in pods["PreferenceSpecifiers"][1:] if g.get("Title")]
    glog = yorum(f"{BASLIK}/glog/logging.h").split("\n\nAuthor:")[0]
    apache = oku("node_modules/detect-libc/LICENSE")
    assert "Apache License" in apache and "END OF TERMS" in apache
    fmt = open(f"{BASLIK}/fmt/format.h", encoding="utf-8").read()
    kayit += [
        ("libdav1d", oku(f"{PODS}/libdav1d/dav1d/COPYING")),
        ("Yoga", oku("node_modules/react-native/LICENSE")),
        ("fmt", fmt[2:fmt.index("*/")].strip()),
        ("double-conversion", yorum(f"{BASLIK}/double-conversion/double-conversion.h")),
        ("glog", glog),
        ("SocketRocket", glog.replace("Copyright (c) 1999, Google Inc.", "Copyright 2012 Square Inc.\nPortions Copyright (c) 2016-present, Facebook, Inc.").replace("Google Inc.", "Facebook")),
        ("folly", "Copyright (c) Meta Platforms, Inc. and affiliates.\n\n" + apache),
        ("boost, fast_float", "Distributed under the Boost Software License, Version 1.0.\nhttps://www.boost.org/LICENSE_1_0.txt"),
    ]
    kayit += [npm_lisans(y) for y in npm_paketleri(harita)]

    gruplar = {}  # aynı metin bir kez yazılır
    for ad, metin in kayit:
        assert len(metin) > 60, f"boş lisans: {ad}"
        gruplar.setdefault(metin, [])
        if ad not in gruplar[metin]:
            gruplar[metin].append(ad)
    os.makedirs(CIKTI, exist_ok=True)
    plistlib.dump({"PreferenceSpecifiers": [{"Type": "PSGroupSpecifier", "Title": ", ".join(a), "FooterText": m} for m, a in gruplar.items()]},
                  open(f"{CIKTI}/Lisanslar.plist", "wb"))
    plistlib.dump({"PreferenceSpecifiers": [{"Type": "PSChildPaneSpecifier", "Title": "Açık kaynak lisansları", "File": "Lisanslar"}]},
                  open(f"{CIKTI}/Root.plist", "wb"))
    print(f"{len({a for v in gruplar.values() for a in v})} kütüphane, {len(gruplar)} metin")


if __name__ == "__main__":
    main(sys.argv[1])
