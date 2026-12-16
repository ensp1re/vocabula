import type { Term } from '../types/term.ts';
import coyoteTime from './game-feel/coyote-time.ts';
import hitstop from './game-feel/hitstop.ts';
import impactFrame from './game-feel/impact-frame.ts';
import diegeticUi from './interface/diegetic-ui.ts';
import informationScent from './interface/information-scent.ts';
import progressiveDisclosure from './interface/progressive-disclosure.ts';
import gracefulDegradation from './responsiveness/graceful-degradation.ts';
import optimisticUi from './responsiveness/optimistic-ui.ts';
import perceivedLatency from './responsiveness/perceived-latency.ts';
import deadlockFreedom from './systems/deadlock-freedom.ts';
import linearizability from './systems/linearizability.ts';
import liveness from './systems/liveness.ts';
import vacuouslyTrue from './systems/vacuously-true.ts';

// Every word, in no order. Add a new word here after creating its file.
export const allTerms: Term[] = [
  coyoteTime,
  hitstop,
  impactFrame,
  diegeticUi,
  informationScent,
  progressiveDisclosure,
  gracefulDegradation,
  optimisticUi,
  perceivedLatency,
  deadlockFreedom,
  linearizability,
  liveness,
  vacuouslyTrue,
];
