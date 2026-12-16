import { IconBed } from '@/design/icons/bed';
import { IconBox } from '@/design/icons/box';
import { IconBriefcase } from '@/design/icons/briefcase';
import { IconChair } from '@/design/icons/chair';
import { IconCouch } from '@/design/icons/couch';
import { IconCycling } from '@/design/icons/cycling';
import { IconDistance } from '@/design/icons/distance';
import { IconExercise } from '@/design/icons/exercise';
import { IconExerciseArea } from '@/design/icons/exercise-area';
import { IconExerciseSquat } from '@/design/icons/exercise-squat';
import { IconExerciseStand } from '@/design/icons/exercise-stand';
import { IconExerciseUp } from '@/design/icons/exercise-up';
import { IconHandHold } from '@/design/icons/hand-hold';
import { IconHandPointing } from '@/design/icons/hand-pointing';
import { IconKeyboard } from '@/design/icons/keyboard';
import { IconMapDirections } from '@/design/icons/map-directions';
import { IconMixExercise } from '@/design/icons/mix-exercise';
import { IconMobility } from '@/design/icons/mobility';
import { IconMultipleDevices } from '@/design/icons/multiple-devices';
import { IconStanding } from '@/design/icons/standing';
import { IconSteps } from '@/design/icons/steps';
import { IconStrengthAlt } from '@/design/icons/strength-alt';
import type { IconComponent } from '@/design/icons/types';

/** One icon per label, with labels exactly as written in `STRUGGLES`. */
export const ICON_SET: { label: string; icon: IconComponent }[] = [
  { label: 'Sitting', icon: IconChair },
  { label: 'Standing', icon: IconStanding },
  { label: 'Walking', icon: IconSteps },
  { label: 'Walking longer distances', icon: IconDistance },
  { label: 'Walking fast', icon: IconExerciseStand },
  { label: 'Lifting', icon: IconBox },
  { label: 'Lifting things', icon: IconBox },
  { label: 'Carrying things', icon: IconBox },
  { label: 'Sleeping', icon: IconBed },
  { label: 'Looking at screens', icon: IconMultipleDevices },
  { label: 'Typing or using a phone', icon: IconKeyboard },
  { label: 'Getting through work', icon: IconBriefcase },
  { label: 'Reaching overhead', icon: IconExerciseUp },
  { label: 'Elbow movement', icon: IconStrengthAlt },
  { label: 'Squatting or kneeling', icon: IconExerciseSquat },
  { label: 'Getting in and out', icon: IconExerciseSquat },
  { label: 'Doing hobbies or sport', icon: IconCycling },
  { label: 'Doing hobbies', icon: IconCycling },
  { label: 'Using both arms', icon: IconExercise },
  { label: 'Fine tasks', icon: IconHandPointing },
  { label: 'Walking on uneven ground', icon: IconExerciseArea },
  { label: 'Using stairs', icon: IconMixExercise },
  { label: 'Using stairs and curbs', icon: IconMixExercise },
  { label: 'Driving', icon: IconMapDirections },
  { label: 'Gripping', icon: IconHandHold },
  { label: 'Putting on shoes and socks', icon: IconSteps },
  { label: 'Wearing normal shoes', icon: IconSteps },
  { label: 'Standing up', icon: IconCouch },
  { label: 'Wrist movement', icon: IconMobility },
];
