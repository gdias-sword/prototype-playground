// "Our take on your answers", simplified version.
// Source: dev source sheet, tab "Our take simplified (dev source)".
// Weblate keys: thrive_enrollment_take_simple_{pain|surgery|injury}_{recent|longer}_{headline|body|highpain_body}.

type Take = { headline: string; body: string };
type Copy = { headline: string; body: string; highPain?: string };

// {area}: singular for one side or not asked, plural when both sides.
const PLURAL: Record<string, string> = {
  shoulder: 'shoulders',
  elbow: 'elbows',
  wrist: 'wrists or hands',
  hip: 'hips',
  knee: 'knees',
  ankle: 'ankles or feet',
};

const SINGULAR: Record<string, string> = {
  neck: 'neck',
  back: 'back',
  shoulder: 'shoulder',
  elbow: 'elbow',
  wrist: 'wrist or hand',
  hip: 'hip',
  knee: 'knee',
  ankle: 'ankle or foot',
};

export function takeArea(area: string, where?: string, both?: boolean): string {
  if (area === 'back' && (where === 'upper' || where === 'lower')) {
    return `${where} back`;
  }
  if (both && PLURAL[area]) return PLURAL[area];
  return SINGULAR[area] ?? area;
}

// The 4 onboarding timings map to 2: recent or longer.
const RECENT = new Set(['lt2', '2to4', 'lt6w', '6wto3m']);

const COPY: Record<string, Record<'recent' | 'longer', Copy>> = {
  chronic: {
    recent: {
      headline: 'Recent pain in your {area} is common, and the right exercise can help.',
      body: 'When pain is new, you might find yourself moving less to protect your {area}, which can bring stiffness and make everyday activities harder. Gentle, guided movement helps keep you moving and is one of the best ways to start.',
    },
    longer: {
      headline: 'Your {area} can still feel better, even when pain has lasted a while.',
      body: 'When pain lasts, it’s common to move less to avoid it, which can leave the muscles around your {area} weaker and stiffer, and the body can become more sensitive to pain. That makes everyday activities harder, and the right exercise helps rebuild strength and movement.',
    },
  },
  surgery: {
    recent: {
      headline: 'The first months after surgery on your {area} are when exercise matters most.',
      body: 'In the first weeks and months after surgery, the muscles around your {area} have had to rest and are often weaker and less used to load, so everyday activities can feel hard. Gentle, guided exercise, within clinical guidance, helps you build that strength back.',
      highPain: 'Early on, swelling, healing tissue and weaker muscles can make the area around the surgery extra sensitive, which is why everyday activities can hurt so much right now. That sensitivity tends to settle as you heal, and gentle, guided exercise within clinical guidance is one of the most effective ways to manage this kind of pain.',
    },
    longer: {
      headline: 'Even long after surgery, your {area} can still get stronger.',
      body: 'After months of protecting your {area}, the surrounding muscles often haven’t fully caught up, and the body may adapt by moving differently. That can make everyday activities harder, but muscles keep responding to exercise at any stage.',
      highPain: 'When pain lasts after surgery, it can be because of weakness or stiffness around your {area}, or because your body has become more sensitive to movement. The right exercise builds strength and helps your body feel safe moving again, and is one of the most effective ways to manage this kind of pain.',
    },
  },
  injury: {
    recent: {
      headline: 'Recent injuries to your {area} often respond well to the right exercise.',
      body: 'After an injury, soreness is common and the muscles around your {area} tighten as protection, which can cost some strength and control. That’s why everyday activities can feel hard, and gentle, guided movement helps build both back.',
      highPain: 'Right after an injury, soreness and sensitivity are common, and moving less to protect your {area} can add stiffness on top. This tends to settle over time, and gentle, guided exercise is one of the most effective ways to manage this kind of pain.',
    },
    longer: {
      headline: 'Some injuries to the {area} take longer to settle, and that’s more common than it feels.',
      body: 'After an injury, it’s common to lose some strength from protecting your {area} and to start avoiding everyday activities, which can keep things stiff. Building strength and moving the right way helps break that cycle, and we’ll help you do it.',
      highPain: 'When pain lasts, your body can stay on high alert and react to everyday movements. The right exercise helps calm that response and strengthen your {area}, and is one of the most effective ways to manage this kind of pain.',
    },
  },
};

export function simpleTake(
  reason: string,
  when: string | undefined,
  pain: number,
  area: string,
): Take {
  const useCase = COPY[reason] ?? COPY.chronic;
  const copy = useCase[when && !RECENT.has(when) ? 'longer' : 'recent'];
  // Pain 7-10 swaps the body for surgery and injury; pain keeps one body.
  const body = pain >= 7 && copy.highPain ? copy.highPain : copy.body;
  const fill = (text: string) => text.replaceAll('{area}', area);
  return { headline: fill(copy.headline), body: fill(body) };
}
