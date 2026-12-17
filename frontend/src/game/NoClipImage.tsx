// REVIZYON-075 (one variable, render cost): React Native's Image clips its
// outer view by default, and under Fabric RCTViewComponentView then puts a
// CAShapeLayer MASK on the inner UIImageView even with no corner radius
// (RCTViewComponentView.mm "clipping"). A masked layer is drawn through a Core
// Animation offscreen pass every frame. On-device LayerDiag inventory (R074):
// 95 image layers, every one MASK(CAShapeLayer); Xcode "Color Offscreen-
// Rendered" painted the whole game yellow, and removing those clips at run
// time ("noclip") cleared it with no visible change.
// This wrapper is React Native's Image plus overflow "visible", so the outer
// view does not clip and no mask is added. All game images use "stretch"
// (or are fully covered), so nothing can draw outside its box.
// DANSCI-MAFYA-KAYBOLMA (2026-12-17): kırpmalı bir Image'in iç UIImageView'ına Fabric maske takar
// (RCTViewComponentView "clipping"); kırpma kapalıyken bu iç maskeyi hiç temizlemez. Fabric görünümü geri
// dönüştürünce bayat maske (eski boyut) karakter katmanına geçer: gövde görünmez ya da sol üstten dar şerit kalır.
// Bu yüzden oyundaki HER React Native görseli bu sarmalayıcıdan geçer (Animated sürümü dahil); havuza maskeli görünüm girmez.
// Kural ai_review_evidence/DANSCI-MAFYA-KAYBOLMA-2026-12-17/test_noclip.cjs ile denetlenir.
import { type ComponentRef, forwardRef } from "react";
import { Image, type ImageProps } from "react-native";
import Animated from "react-native-reanimated";

export const NO_IMAGE_CLIP = true as boolean;
const VISIBLE = { overflow: "visible" as const };

export const NoClipImage = forwardRef<ComponentRef<typeof Image>, ImageProps>(function NoClipImage(props, ref) {
  return <Image ref={ref} {...props} style={NO_IMAGE_CLIP ? [props.style, VISIBLE] : props.style} />;
});

/** Animated.Image yerine: Reanimated stilli, kırpmasız görsel. */
export const AnimatedNoClipImage = Animated.createAnimatedComponent(NoClipImage);
