'use client';

import appStore from './assets/app-store.svg';
import googlePlay from './assets/google-play.svg';
import icStar from './assets/ic-star.svg';
import qrCode from './assets/qr.svg';
import swordSymbol from './assets/sword-symbol.svg';
import {
  CelebrationBloom,
  CelebrationHeadline,
  CelebrationMark,
  Rise,
} from './celebration';
import {
  OnboardingMedia,
  OnboardingMobileStage,
  OnboardingWash,
} from './onboarding-panel';
import { QrCode } from './qr-attention';
import { FitbitDisclaimer } from '../reward';

// Last page, copied from Gonçalo's "Thrive summary app download" prototype.

function assetSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

export function EndScreen({
  name,
  area,
  hasFitbit,
}: {
  name: string;
  area: string;
  hasFitbit: boolean;
}) {
  return (
    <div className="relative isolate flex min-h-full flex-col text-[#0d0d0d]">
      <OnboardingWash />
      <OnboardingMedia hasFitbit={hasFitbit} />
      <div className="mx-auto flex w-full max-w-[1080px] flex-1 flex-col px-6 pt-6 pb-8 lg:flex-row lg:items-center lg:px-16 lg:py-10 xl:px-0">
        <div className="flex w-full flex-1 flex-col gap-6 lg:max-w-[min(600px,calc(57.34vw-128px))] lg:flex-none lg:gap-10">
          <div className="relative">
            <CelebrationBloom />
            <div className="relative z-1 flex flex-col">
              <CelebrationMark celebration="confetti" />
              <Rise delay={0.4} className="pt-4 lg:pt-6">
                <p className="text-foreground-neutral-faded text-[16px] leading-6">
                  You’re all set{name ? `, ${name}` : ''}
                </p>
              </Rise>
              <Rise delay={0.5} className="pt-3">
                <CelebrationHeadline
                  celebration="confetti"
                  ending={` to start your ${area} program`}
                >
                  Download the Sword Health app
                </CelebrationHeadline>
              </Rise>
            </div>
          </div>
          <OnboardingMobileStage hasFitbit={hasFitbit} />
          <Rise delay={0.8} className="hidden items-center gap-6 lg:flex">
            <QrCode src={assetSrc(qrCode)} />
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-4">
              <p className="text-[18px] leading-[26px] tracking-[0.2px]">
                <span className="font-semibold">Scan the QR code</span> to
                download
              </p>
              <AppRating />
              <div className="flex flex-wrap items-center gap-3">
                <img alt="Get it on Google Play" src={assetSrc(googlePlay)} />
                <img alt="Download on the App Store" src={assetSrc(appStore)} />
              </div>
            </div>
          </Rise>
          {/* The small print for the asterisk on "free Fitbit®" in the kit card. */}
          {hasFitbit && (
            <Rise delay={1.2}>
              <FitbitDisclaimer />
            </Rise>
          )}
        </div>
      </div>
    </div>
  );
}

function AppRating() {
  return (
    <div className="flex items-center gap-2">
      <span className="flex size-8 items-center justify-center overflow-clip rounded-[4px] bg-white shadow-[0_3px_6px_rgba(31,34,44,0.05)]">
        <img
          alt=""
          src={assetSrc(swordSymbol)}
          className="h-[21.33px] w-auto"
        />
      </span>
      <span className="flex items-center gap-1">
        <span
          role="img"
          aria-label="Rated 4.8 out of 5"
          className="flex items-center gap-0.5"
        >
          {[0, 1, 2, 3].map((index) => (
            <Star key={index} />
          ))}
          <span className="size-4 shrink-0">
            <span className="block w-[9.6px] overflow-hidden">
              <Star />
            </span>
          </span>
        </span>
        <span className="text-[14px] leading-5 font-semibold">4.8/5</span>
      </span>
    </div>
  );
}

function Star() {
  return (
    <span className="relative block size-4 shrink-0">
      <img
        alt=""
        src={assetSrc(icStar)}
        className="absolute top-[1.89px] left-[1.6px]"
      />
    </span>
  );
}
