'use client';

import { cn } from '@/design/utils';
import { useMemo, type RefObject } from 'react';
import {
  PhoenixLineText,
  PhoenixTools,
  STACK_COMPACT_MS,
  REGION_STACK_WINDOW_PX,
  STACK_WINDOW_MAX_PX,
  shouldCompactStack,
  toolShellFills,
  stackOpacity,
  useStackWindow,
  windowedTurns,
  type ConversationProps,
  type PhoenixStep,
} from './phoenix-scene';
import { impactHint, kitTeaserHint, safetyHint } from './script';

function questionSubtitle(props: ConversationProps) {
  const { step } = props;
  if (step.kind === 'impact') {
    return impactHint();
  }
  if (step.kind === 'kit-teaser') return kitTeaserHint();
  if (step.kind === 'safety') return safetyHint();
  return null;
}

const LIST_CLASS = 'flex w-full shrink-0 flex-col items-stretch gap-2.5';
const STACK_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const LINE_TRANSITION = `color ${STACK_COMPACT_MS}ms ${STACK_EASE}, opacity ${STACK_COMPACT_MS}ms ${STACK_EASE}, transform ${STACK_COMPACT_MS}ms ${STACK_EASE}`;

function useConversationStack(props: ConversationProps) {
  const visibleTurns = useMemo(() => windowedTurns(props.turns), [props.turns]);
  const windowMax =
    props.step.kind === 'region' ? REGION_STACK_WINDOW_PX : STACK_WINDOW_MAX_PX;
  const { listRef, frameRef, isFilled, promptHeight } = useStackWindow(
    visibleTurns,
    windowMax,
  );

  return {
    visibleTurns,
    listRef,
    frameRef,
    isFilled,
    promptHeight,
    windowMax,
    currentId: visibleTurns.at(-1)?.id,
    isCompact:
      props.toolReady &&
      shouldCompactStack(props.step, props.excludedAreas) &&
      visibleTurns.at(-1)?.role === 'phoenix' &&
      visibleTurns.at(-1)?.kind === 'question',
  };
}

function StackFrame({
  maxHeight,
  frameRef,
  fadeTop,
  children,
}: {
  maxHeight: number;
  frameRef: RefObject<HTMLDivElement | null>;
  fadeTop?: boolean;
  children: React.ReactNode;
}) {
  const frameStyle = {
    maxHeight,
    transition: `max-height ${STACK_COMPACT_MS}ms ${STACK_EASE}`,
  };

  return (
    <div
      ref={frameRef}
      className={cn(
        'relative shrink-0 overflow-visible',
        fadeTop && 'phoenix-stack-window',
      )}
      style={{
        ...frameStyle,
        clipPath: 'inset(-8px 0 0)',
      }}
    >
      <div
        className="flex flex-col justify-end overflow-visible"
        style={frameStyle}
      >
        {children}
      </div>
    </div>
  );
}

function lineMotion(fromEnd: number) {
  return {
    opacity: stackOpacity(fromEnd),
    transition: LINE_TRANSITION,
    animation:
      'line-in 1300ms cubic-bezier(0.22, 1, 0.36, 1) backwards' as const,
  };
}

function Tools(props: ConversationProps) {
  return (
    <PhoenixTools
      step={props.step}
      show={props.toolReady}
      excludedAreas={props.excludedAreas}
      selectedAnswer={props.selectedAnswer}
      selectedRegions={props.selectedRegions}
      selectedImpacts={props.selectedImpacts}
      area={props.area}
      impactLayout={props.impactLayout}
      onReady={props.onReady}
      onArea={props.onArea}
      onRegions={props.onRegions}
      onDuration={props.onDuration}
      onIntensity={props.onIntensity}
      onImpact={props.onImpact}
      onMore={props.onMore}
      onActivity={props.onActivity}
      onCallYes={props.onCallYes}
      onCallNo={props.onCallNo}
      onRemindYes={props.onRemindYes}
      onRemindNo={props.onRemindNo}
      panelContent={props.panelContent}
    />
  );
}

function PhoenixTurn({
  turn,
  isCurrent,
  fromEnd,
  hasStreamedTurn,
  instantStream,
  onTurnStreamComplete,
}: {
  turn: ConversationProps['turns'][number];
  isCurrent: boolean;
  fromEnd: number;
  hasStreamedTurn?: (turnId: string) => boolean;
  instantStream?: boolean;
  onTurnStreamComplete: (turnId: string) => void;
}) {
  return (
    <p
      className="text-title-large-subtle text-foreground-neutral-default text-start font-sans"
      style={lineMotion(fromEnd)}
    >
      <PhoenixLineText
        text={turn.text}
        kind={turn.kind}
        shouldStream={
          isCurrent && turn.role === 'phoenix' && !hasStreamedTurn?.(turn.id)
        }
        instantStream={instantStream}
        onStreamComplete={() => onTurnStreamComplete(turn.id)}
      />
    </p>
  );
}

function advanceHandler(props: ConversationProps) {
  if (props.step.kind === 'guide') return props.onGuideAdvance;
  if (props.step.kind === 'session' || props.step.kind === 'placement-intro') {
    return props.onSessionAdvance;
  }
  return undefined;
}

export function ConversationShell(props: ConversationProps) {
  const { step, onTurnStreamComplete } = props;
  const {
    visibleTurns,
    listRef,
    frameRef,
    isFilled,
    promptHeight,
    windowMax,
    currentId,
    isCompact,
  } = useConversationStack(props);

  const maxHeight = isCompact && promptHeight > 0 ? promptHeight : windowMax;

  return (
    <div
      className={cn(
        'flex min-h-0 flex-1 flex-col px-4 pt-5',
        !toolShellFills(step) && 'pb-24',
      )}
      onClick={advanceHandler(props)}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <StackFrame
          maxHeight={maxHeight}
          frameRef={frameRef}
          fadeTop={!isCompact && isFilled}
        >
          <div ref={listRef} className={LIST_CLASS}>
            {visibleTurns.map((turn, index) => {
              const fromEnd = visibleTurns.length - 1 - index;
              const isCurrent = turn.id === currentId;
              const isLeavingWindow = isCompact && !isCurrent;
              if (isLeavingWindow) return null;

              if (turn.role === 'member') {
                return (
                  <p
                    key={turn.id}
                    className="text-foreground-brand-default text-title-xlarge-strong pr-1 text-right font-sans font-medium"
                    style={lineMotion(fromEnd)}
                  >
                    {turn.text}
                  </p>
                );
              }

              return (
                <PhoenixTurn
                  key={turn.id}
                  turn={turn}
                  isCurrent={isCurrent}
                  fromEnd={fromEnd}
                  hasStreamedTurn={props.hasStreamedTurn}
                  instantStream={props.instantStream}
                  onTurnStreamComplete={onTurnStreamComplete}
                />
              );
            })}
          </div>
        </StackFrame>
        {isCompact && questionSubtitle(props) ? (
          <p className="text-body-large-default text-foreground-neutral-default mt-4 shrink-0">
            {questionSubtitle(props)}
          </p>
        ) : null}
        <Tools {...props} />
      </div>
    </div>
  );
}
