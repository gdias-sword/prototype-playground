import { IconActivity } from '@/design/icons/activity';
import { IconBed } from '@/design/icons/bed';
import { IconBox } from '@/design/icons/box';
import { IconBriefcase } from '@/design/icons/briefcase';
import { IconChair } from '@/design/icons/chair';
import { IconCycling } from '@/design/icons/cycling';
import { IconDistance } from '@/design/icons/distance';
import { IconExercise } from '@/design/icons/exercise';
import { IconExerciseArea } from '@/design/icons/exercise-area';
import { IconExerciseSquat } from '@/design/icons/exercise-squat';
import { IconExerciseStand } from '@/design/icons/exercise-stand';
import { IconExerciseUp } from '@/design/icons/exercise-up';
import { IconHandGrab } from '@/design/icons/hand-grab';
import { IconHandHold } from '@/design/icons/hand-hold';
import { IconHandPointing } from '@/design/icons/hand-pointing';
import { IconKeyboard } from '@/design/icons/keyboard';
import { IconMapDirections } from '@/design/icons/map-directions';
import { IconMixExercise } from '@/design/icons/mix-exercise';
import { IconMultipleDevices } from '@/design/icons/multiple-devices';
import { IconStanding } from '@/design/icons/standing';
import { IconSteps } from '@/design/icons/steps';
import { IconStrengthAlt } from '@/design/icons/strength-alt';
import type { IconComponent } from '@/design/icons/types';

import { REASONS } from '../content';

/** One icon per label, with labels exactly as written in `STRUGGLES`. */
export const ICON_SET: {
  label: string;
  icon: IconComponent;
  /** Name in the Figma core icon set. */
  figma: string;
}[] = [
  { label: 'Sitting', icon: IconChair, figma: 'ic_chair' },
  { label: 'Standing', icon: IconStanding, figma: 'ic_standing' },
  { label: 'Walking', icon: IconSteps, figma: 'ic_steps' },
  {
    label: 'Walking longer distances',
    icon: IconDistance,
    figma: 'ic_distance',
  },
  { label: 'Walking fast', icon: IconActivity, figma: 'ic_activity' },
  { label: 'Lifting', icon: IconBox, figma: 'ic_box' },
  { label: 'Lifting things', icon: IconBox, figma: 'ic_box' },
  { label: 'Carrying things', icon: IconBox, figma: 'ic_box' },
  { label: 'Sleeping', icon: IconBed, figma: 'ic_bed' },
  {
    label: 'Looking at screens',
    icon: IconMultipleDevices,
    figma: 'ic_multiple_devices',
  },
  {
    label: 'Typing or using a phone',
    icon: IconKeyboard,
    figma: 'ic_keyboard',
  },
  { label: 'Getting through work', icon: IconBriefcase, figma: 'ic_briefcase' },
  { label: 'Reaching overhead', icon: IconExerciseUp, figma: 'ic_exercise_up' },
  { label: 'Elbow movement', icon: IconStrengthAlt, figma: 'ic_strength_alt' },
  {
    label: 'Squatting or kneeling',
    icon: IconMixExercise,
    figma: 'ic_mix_exercise',
  },
  {
    label: 'Getting in and out',
    icon: IconExerciseSquat,
    figma: 'ic_exercise_squat',
  },
  { label: 'Doing hobbies or sport', icon: IconCycling, figma: 'ic_cycling' },
  { label: 'Doing hobbies', icon: IconCycling, figma: 'ic_cycling' },
  { label: 'Using both arms', icon: IconExercise, figma: 'ic_exercise' },
  { label: 'Fine tasks', icon: IconHandPointing, figma: 'ic_hand_pointing' },
  {
    label: 'Walking on uneven ground',
    icon: IconExerciseArea,
    figma: 'ic_exercise_area',
  },
  {
    label: 'Using stairs',
    icon: IconExerciseStand,
    figma: 'ic_exercise_stand',
  },
  {
    label: 'Using stairs and curbs',
    icon: IconExerciseStand,
    figma: 'ic_exercise_stand',
  },
  { label: 'Driving', icon: IconMapDirections, figma: 'ic_map_directions' },
  { label: 'Gripping', icon: IconHandGrab, figma: 'ic_hand_system' },
  { label: 'Putting on shoes and socks', icon: IconSteps, figma: 'ic_steps' },
  { label: 'Wearing normal shoes', icon: IconSteps, figma: 'ic_steps' },
  { label: 'Standing up', icon: IconExerciseSquat, figma: 'ic_exercise_squat' },
  { label: 'Wrist movement', icon: IconHandHold, figma: 'ic_hand_hold' },
];

/** Figma names for the "What brought you here?" answers and the feedback screen after each. */
const REASON_FIGMA: Record<string, { icon: string; infoIcon: string }> = {
  chronic: { icon: 'ic_pain_moderate', infoIcon: 'ic_chart_up' },
  surgery: { icon: 'ic_prescription_check', infoIcon: 'ic_steps' },
  injury: { icon: 'ic_consultation', infoIcon: 'ic_strength_alt' },
};

/** Icons come from `REASONS`, so this stays in step with the flow. */
export const REASON_ICON_SET = Object.entries(REASONS).map(([id, item]) => ({
  label: item.label,
  answer: { icon: item.icon, figma: REASON_FIGMA[id].icon },
  feedback: { icon: item.infoIcon, figma: REASON_FIGMA[id].infoIcon },
}));
