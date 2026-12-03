import type { BodyArea } from './script';
import ankle from './assets/areas/ankle.webp';
import back from './assets/areas/back.webp';
import elbow from './assets/areas/elbow.webp';
import hip from './assets/areas/hip.webp';
import knee from './assets/areas/knee.webp';
import neck from './assets/areas/neck.webp';
import shoulder from './assets/areas/shoulder.webp';
import wristHand from './assets/areas/wrist-hand.webp';
import ankleRegion from './assets/regions/ankle.webp';
import buttocks from './assets/regions/buttocks.webp';
import calf from './assets/regions/calf.webp';
import chest from './assets/regions/chest.webp';
import elbowRegion from './assets/regions/elbow.webp';
import foot from './assets/regions/foot.webp';
import forearm from './assets/regions/forearm.webp';
import groin from './assets/regions/groin.webp';
import hand from './assets/regions/hand.webp';
import hipRegion from './assets/regions/hip.webp';
import kneeRegion from './assets/regions/knee.webp';
import lowerBack from './assets/regions/lower-back.webp';
import middleBack from './assets/regions/middle-back.webp';
import neckRegion from './assets/regions/neck.webp';
import shin from './assets/regions/shin.webp';
import shoulderRegion from './assets/regions/shoulder.webp';
import thigh from './assets/regions/thigh.webp';
import upperArm from './assets/regions/upper-arm.webp';
import upperBack from './assets/regions/upper-back.webp';
import wrist from './assets/regions/wrist.webp';

function assetSrc(asset: string | { src: string }) {
  return typeof asset === 'string' ? asset : asset.src;
}

export const AREA_PHOTOS: Record<BodyArea, string> = {
  Neck: assetSrc(neck),
  Shoulder: assetSrc(shoulder),
  Elbow: assetSrc(elbow),
  'Wrist/Hand': assetSrc(wristHand),
  Back: assetSrc(back),
  Hip: assetSrc(hip),
  Knee: assetSrc(knee),
  Ankle: assetSrc(ankle),
};

export const REGION_PHOTOS: Record<string, string> = {
  Neck: assetSrc(neckRegion),
  Chest: assetSrc(chest),
  'Shoulder / Shoulder blade': assetSrc(shoulderRegion),
  'Upper Arm': assetSrc(upperArm),
  'Upper Back': assetSrc(upperBack),
  'Middle Back': assetSrc(middleBack),
  'Lower Back': assetSrc(lowerBack),
  Elbow: assetSrc(elbowRegion),
  Forearm: assetSrc(forearm),
  Wrist: assetSrc(wrist),
  'Hand / Fingers / Thumb': assetSrc(hand),
  'Buttocks / Glutes': assetSrc(buttocks),
  Hip: assetSrc(hipRegion),
  Groin: assetSrc(groin),
  Thigh: assetSrc(thigh),
  Knee: assetSrc(kneeRegion),
  Shin: assetSrc(shin),
  Calf: assetSrc(calf),
  Ankle: assetSrc(ankleRegion),
  'Foot / Heel / Toes': assetSrc(foot),
};
