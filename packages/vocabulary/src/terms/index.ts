import type { Term } from '../types/term.ts';
import invariant from './code-design/invariant.ts';
import makeIllegalStatesUnrepresentable from './code-design/make-illegal-states-unrepresentable.ts';
import stateMachine from './code-design/state-machine.ts';
import coyoteTime from './game-feel/coyote-time.ts';
import hitstop from './game-feel/hitstop.ts';
import impactFrame from './game-feel/impact-frame.ts';
import diegeticUi from './interface/diegetic-ui.ts';
import informationScent from './interface/information-scent.ts';
import progressiveDisclosure from './interface/progressive-disclosure.ts';
import coldStart from './performance/cold-start.ts';
import hillClimbing from './performance/hill-climbing.ts';
import interactionToNextPaint from './performance/interaction-to-next-paint.ts';
import gracefulDegradation from './responsiveness/graceful-degradation.ts';
import optimisticUi from './responsiveness/optimistic-ui.ts';
import perceivedLatency from './responsiveness/perceived-latency.ts';
import canaryRelease from './shipping/canary-release.ts';
import ciGate from './shipping/ci-gate.ts';
import featureFlag from './shipping/feature-flag.ts';
import deadlockFreedom from './systems/deadlock-freedom.ts';
import linearizability from './systems/linearizability.ts';
import liveness from './systems/liveness.ts';
import vacuouslyTrue from './systems/vacuously-true.ts';
import goldenTesting from './testing/golden-testing.ts';
import mutationTesting from './testing/mutation-testing.ts';
import propertyBasedTesting from './testing/property-based-testing.ts';
import tautologicalTest from './testing/tautological-test.ts';

// Every word, in no order. Add a new word here after creating its file.
export const allTerms: Term[] = [
  invariant,
  makeIllegalStatesUnrepresentable,
  stateMachine,
  coyoteTime,
  hitstop,
  impactFrame,
  diegeticUi,
  informationScent,
  progressiveDisclosure,
  coldStart,
  hillClimbing,
  interactionToNextPaint,
  gracefulDegradation,
  optimisticUi,
  perceivedLatency,
  canaryRelease,
  ciGate,
  featureFlag,
  deadlockFreedom,
  linearizability,
  liveness,
  vacuouslyTrue,
  goldenTesting,
  mutationTesting,
  propertyBasedTesting,
  tautologicalTest,
];
