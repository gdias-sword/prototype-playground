import { SwordLogo } from '@/design/assets/logos/sword';
import { Button } from '@/design/components/button';
import { cn } from '@/design/utils';
import appStore from './assets/app-store.svg';
import googlePlay from './assets/google-play.svg';
import icAccessibility from './assets/ic-accessibility.svg';
import icChevronDown16 from './assets/ic-chevron-down-16.svg';
import icChevronDown20 from './assets/ic-chevron-down-20.svg';
import icMenu from './assets/ic-menu.svg';
import icStar from './assets/ic-star.svg';
import icWorld from './assets/ic-world.svg';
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

const MEMBER_FIRST_NAME = 'Gonçalo';

function assetSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

export default function BloomSummaryAppDownload() {
  return <Screen />;
}

function Screen() {
  return (
    <div className="bg-background-neutral-default text-foreground-neutral-default max-lg:from-background-neutral-default max-lg:to-background-brand-faded relative isolate flex min-h-dvh flex-col overflow-hidden max-lg:bg-linear-to-b">
      <OnboardingWash />
      <OnboardingMedia />
      <Header />
      <main className="relative z-2 mx-auto flex min-h-0 w-full max-w-270 flex-1 flex-col overflow-x-clip overflow-y-auto px-6 pt-6 lg:flex-row lg:items-center lg:overflow-visible lg:px-16 lg:py-10 xl:px-0">
        <Content />
      </main>
      <Rise
        delay={2}
        className="relative z-2 shrink-0 px-6 pt-4 pb-[max(16px,env(safe-area-inset-bottom))] lg:hidden"
      >
        <DownloadBar />
      </Rise>
    </div>
  );
}

function Header() {
  return (
    <header className="relative z-4 flex h-12 shrink-0 items-center px-6 lg:h-20 lg:gap-12 lg:px-16">
      <SwordLogo className="h-6 w-24.25" />
      <div className="flex-1" />
      <button
        type="button"
        aria-label="Menu"
        className="flex size-10 cursor-pointer items-center justify-center lg:hidden"
      >
        <img alt="" src={assetSrc(icMenu)} />
      </button>
      <div className="text-body-medium-strong hidden items-center gap-6 lg:flex">
        <button
          type="button"
          className="flex cursor-pointer items-center gap-2"
        >
          <img alt="" src={assetSrc(icWorld)} />
          <span className="flex items-center gap-1">
            <span>
              US <span className="font-normal">(EN)</span>
            </span>
            <img alt="" src={assetSrc(icChevronDown16)} />
          </span>
        </button>
        <button
          type="button"
          aria-label="Accessibility"
          className="flex size-6 cursor-pointer items-center justify-center"
        >
          <img alt="" src={assetSrc(icAccessibility)} />
        </button>
        <button
          type="button"
          className="text-foreground-neutral-strong flex h-10 cursor-pointer items-center gap-2 rounded-xl"
        >
          Member Name
          <img alt="" src={assetSrc(icChevronDown20)} />
        </button>
      </div>
    </header>
  );
}

function Content() {
  return (
    <div className="flex w-full flex-1 flex-col gap-6 lg:max-w-[min(600px,calc(57.34vw-128px))] lg:flex-none lg:gap-10">
      <div className="relative">
        <CelebrationBloom />
        <div className="relative z-1 flex flex-col">
          <CelebrationMark celebration="confetti" />
          <Rise delay={0.4} className="pt-4 lg:pt-6">
            <p className="text-body-large-default text-foreground-neutral-faded">
              You’re all set, {MEMBER_FIRST_NAME}
            </p>
          </Rise>
          <Rise delay={0.5} className="pt-3">
            <CelebrationHeadline
              celebration="confetti"
              ending=" to start your program"
            >
              Download the Sword Health app
            </CelebrationHeadline>
          </Rise>
        </div>
      </div>
      <OnboardingMobileStage />
      <Rise delay={0.8} className="hidden items-center gap-6 lg:flex">
        <QrCode src={assetSrc(qrCode)} />
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-4">
          <p className="text-title-small-strong font-normal">
            <span className="font-semibold">Scan the QR code</span> to download
          </p>
          <AppRating />
          <div className="flex flex-wrap items-center gap-3">
            <img alt="Get it on Google Play" src={assetSrc(googlePlay)} />
            <img alt="Download on the App Store" src={assetSrc(appStore)} />
          </div>
        </div>
      </Rise>
    </div>
  );
}

function DownloadBar() {
  return (
    <Button
      size="large"
      className="bg-background-brand-default hover:bg-background-brand-default w-full"
    >
      Continue in the Sword app
    </Button>
  );
}

function AppRating({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="bg-background-neutral-default shadow-small flex size-8 items-center justify-center overflow-clip rounded-[4px]">
        <img alt="" src={assetSrc(swordSymbol)} className="h-5.25 w-auto" />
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
            <span className="block w-2.5 overflow-hidden">
              <Star />
            </span>
          </span>
        </span>
        <span className="text-body-medium-strong">4.8/5</span>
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
        className="absolute top-0.5 left-0.5"
      />
    </span>
  );
}
