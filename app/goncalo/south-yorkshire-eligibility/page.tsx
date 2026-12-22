'use client';

// South Yorkshire custom eligibility
// In the form — the area sits in the standard form and the work question gets
//   its own page after it. Cheaper to build, and excluded people leave details
// Screening first — both questions come before the form, so excluded people
//   never share their details, at the cost of a new first step

import {
  Flow,
  type Version,
} from '@/app/goncalo/south-yorkshire-eligibility/flow';
import { VariantSidebar } from '@/components/variant-sidebar';

export default function SouthYorkshireEligibility() {
  return (
    <VariantSidebar
      title="South Yorkshire Eligibility"
      author="Gonçalo"
      groups={[
        {
          param: 'version',
          title: 'Where we ask',
          options: [
            {
              id: 'form',
              label: 'In the form',
              hint: 'Then the work question',
            },
            {
              id: 'screening',
              label: 'Screening first',
              hint: 'Both before the form',
            },
          ],
        },
      ]}
    >
      {({ version }) => <Flow key={version} version={version as Version} />}
    </VariantSidebar>
  );
}
