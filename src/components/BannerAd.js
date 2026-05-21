import React, { useState } from "react";
import { View, Platform } from "react-native";
import {
  BannerAd,
  BannerAdSize,
  InterstitialAd,
  AdEventType,
  TestIds,
} from "react-native-google-mobile-ads";

const BANNER_UNIT_ID = Platform.select({
  android: "ca-app-pub-6948989836219815/5393897670",
  ios: TestIds.BANNER,
});

const INTERSTITIAL_UNIT_ID = Platform.select({
  android: "ca-app-pub-6948989836219815/3976874225",
  ios: TestIds.INTERSTITIAL,
});

export const BannerAdView = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <View style={{ alignItems: "center", width: "100%" }}>
      <BannerAd
        unitId={BANNER_UNIT_ID}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
        onAdLoaded={() => setLoaded(true)}
        onAdFailedToLoad={() => {}}
      />
    </View>
  );
};

export const initInterstitial = async () => {
  try {
    const interstitial = InterstitialAd.createForAdRequest(
      INTERSTITIAL_UNIT_ID,
      { requestNonPersonalizedAdsOnly: true }
    );

    await new Promise((resolve, reject) => {
      const unsubLoaded = interstitial.addAdEventListener(
        AdEventType.LOADED,
        () => {
          unsubLoaded();
          resolve();
        }
      );
      const unsubError = interstitial.addAdEventListener(
        AdEventType.ERROR,
        (e) => {
          unsubError();
          reject(e);
        }
      );
      interstitial.load();
    });

    await interstitial.show();
  } catch (_) {}
};
