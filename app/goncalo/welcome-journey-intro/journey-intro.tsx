import { CardTimeline, KitFinish } from './kit-layouts';
import { Container, Footer, SubHeader } from './shell';

interface JourneyIntroProps {
  firstName: string;
  variant: 'steps' | 'cards';
  onContinue: () => void;
}

export function JourneyIntro({
  firstName,
  variant,
  onContinue,
}: JourneyIntroProps) {
  return (
    <>
      <Container
        header={
          <SubHeader
            title={
              <>
                Welcome, {firstName}!
                <br />
                Here’s how you’ll get started.
              </>
            }
          />
        }
      >
        {variant === 'cards' ? <CardTimeline /> : <KitFinish />}
      </Container>
      <Footer label="Continue" isSolid={false} onContinue={onContinue} />
    </>
  );
}
