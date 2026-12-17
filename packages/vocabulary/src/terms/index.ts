import type { Term } from '../types/term.ts';
import codemod from './code-design/codemod.ts';
import customLintRule from './code-design/custom-lint-rule.ts';
import deadCode from './code-design/dead-code.ts';
import deepModule from './code-design/deep-module.ts';
import designByContract from './code-design/design-by-contract.ts';
import guardClause from './code-design/guard-clause.ts';
import invariant from './code-design/invariant.ts';
import makeIllegalStatesUnrepresentable from './code-design/make-illegal-states-unrepresentable.ts';
import moduleBoundary from './code-design/module-boundary.ts';
import parseDontValidate from './code-design/parse-dont-validate.ts';
import preemptivePluralization from './code-design/preemptive-pluralization.ts';
import refinementType from './code-design/refinement-type.ts';
import singleSourceOfTruth from './code-design/single-source-of-truth.ts';
import stateMachine from './code-design/state-machine.ts';
import accelerationCurve from './game-feel/acceleration-curve.ts';
import aimAssist from './game-feel/aim-assist.ts';
import animationCancelling from './game-feel/animation-cancelling.ts';
import anticipation from './game-feel/anticipation.ts';
import apexHang from './game-feel/apex-hang.ts';
import cameraDamping from './game-feel/camera-damping.ts';
import cameraLookAhead from './game-feel/camera-look-ahead.ts';
import cornerCorrection from './game-feel/corner-correction.ts';
import coyoteTime from './game-feel/coyote-time.ts';
import hitstop from './game-feel/hitstop.ts';
import impactFrame from './game-feel/impact-frame.ts';
import inputBuffering from './game-feel/input-buffering.ts';
import screenShake from './game-feel/screen-shake.ts';
import squashAndStretch from './game-feel/squash-and-stretch.ts';
import telegraphing from './game-feel/telegraphing.ts';
import variableJumpHeight from './game-feel/variable-jump-height.ts';
import affordance from './interface/affordance.ts';
import commandPalette from './interface/command-palette.ts';
import diegeticUi from './interface/diegetic-ui.ts';
import emptyState from './interface/empty-state.ts';
import fittsLaw from './interface/fitts-law.ts';
import focusState from './interface/focus-state.ts';
import focusTrap from './interface/focus-trap.ts';
import forgivingFormat from './interface/forgiving-format.ts';
import hicksLaw from './interface/hicks-law.ts';
import informationScent from './interface/information-scent.ts';
import inlineValidation from './interface/inline-validation.ts';
import inputMask from './interface/input-mask.ts';
import progressiveDisclosure from './interface/progressive-disclosure.ts';
import recognitionOverRecall from './interface/recognition-over-recall.ts';
import sensibleDefaults from './interface/sensible-defaults.ts';
import thumbZone from './interface/thumb-zone.ts';
import touchTarget from './interface/touch-target.ts';
import undoOverConfirm from './interface/undo-over-confirm.ts';
import duration from './motion/duration.ts';
import easingCurve from './motion/easing-curve.ts';
import exitAnimation from './motion/exit-animation.ts';
import hoverIntent from './motion/hover-intent.ts';
import interruptibleAnimation from './motion/interruptible-animation.ts';
import layoutAnimation from './motion/layout-animation.ts';
import originAwareAnimation from './motion/origin-aware-animation.ts';
import pressFeedback from './motion/press-feedback.ts';
import reducedMotion from './motion/reduced-motion.ts';
import scrollLinkedAnimation from './motion/scroll-linked-animation.ts';
import sharedElementTransition from './motion/shared-element-transition.ts';
import springAnimation from './motion/spring-animation.ts';
import stagger from './motion/stagger.ts';
import batching from './performance/batching.ts';
import codeSplitting from './performance/code-splitting.ts';
import coldStart from './performance/cold-start.ts';
import frameBudget from './performance/frame-budget.ts';
import framePacing from './performance/frame-pacing.ts';
import frustumCulling from './performance/frustum-culling.ts';
import hillClimbing from './performance/hill-climbing.ts';
import interactionToNextPaint from './performance/interaction-to-next-paint.ts';
import levelOfDetail from './performance/level-of-detail.ts';
import listVirtualization from './performance/list-virtualization.ts';
import memoization from './performance/memoization.ts';
import nPlusOneQuery from './performance/n-plus-one-query.ts';
import objectPooling from './performance/object-pooling.ts';
import timeSlicing from './performance/time-slicing.ts';
import clientSidePrediction from './responsiveness/client-side-prediction.ts';
import debounce from './responsiveness/debounce.ts';
import entityInterpolation from './responsiveness/entity-interpolation.ts';
import gracefulDegradation from './responsiveness/graceful-degradation.ts';
import lagCompensation from './responsiveness/lag-compensation.ts';
import layoutShift from './responsiveness/layout-shift.ts';
import lazyLoading from './responsiveness/lazy-loading.ts';
import loadingMasking from './responsiveness/loading-masking.ts';
import optimisticUi from './responsiveness/optimistic-ui.ts';
import perceivedLatency from './responsiveness/perceived-latency.ts';
import prefetching from './responsiveness/prefetching.ts';
import progressiveEnhancement from './responsiveness/progressive-enhancement.ts';
import skeletonScreen from './responsiveness/skeleton-screen.ts';
import staleWhileRevalidate from './responsiveness/stale-while-revalidate.ts';
import throttle from './responsiveness/throttle.ts';
import blueGreenDeployment from './shipping/blue-green-deployment.ts';
import canaryRelease from './shipping/canary-release.ts';
import ciGate from './shipping/ci-gate.ts';
import darkLaunch from './shipping/dark-launch.ts';
import expandAndContract from './shipping/expand-and-contract.ts';
import featureFlag from './shipping/feature-flag.ts';
import previewDeployment from './shipping/preview-deployment.ts';
import reproducibleBuild from './shipping/reproducible-build.ts';
import semanticVersioning from './shipping/semantic-versioning.ts';
import atomicity from './systems/atomicity.ts';
import backpressure from './systems/backpressure.ts';
import circuitBreaker from './systems/circuit-breaker.ts';
import deadlockFreedom from './systems/deadlock-freedom.ts';
import determinism from './systems/determinism.ts';
import eventualConsistency from './systems/eventual-consistency.ts';
import exponentialBackoff from './systems/exponential-backoff.ts';
import fixedTimestep from './systems/fixed-timestep.ts';
import idempotency from './systems/idempotency.ts';
import linearizability from './systems/linearizability.ts';
import livelock from './systems/livelock.ts';
import liveness from './systems/liveness.ts';
import raceCondition from './systems/race-condition.ts';
import rateLimiting from './systems/rate-limiting.ts';
import starvation from './systems/starvation.ts';
import vacuouslyTrue from './systems/vacuously-true.ts';
import bisect from './testing/bisect.ts';
import bitForBitIdentical from './testing/bit-for-bit-identical.ts';
import contractTest from './testing/contract-test.ts';
import deterministicSimulationTesting from './testing/deterministic-simulation-testing.ts';
import differentialTesting from './testing/differential-testing.ts';
import endToEndTest from './testing/end-to-end-test.ts';
import evalTerm from './testing/eval.ts';
import flakyTest from './testing/flaky-test.ts';
import fuzzing from './testing/fuzzing.ts';
import goldenTesting from './testing/golden-testing.ts';
import mutationTesting from './testing/mutation-testing.ts';
import propertyBasedTesting from './testing/property-based-testing.ts';
import recordAndReplay from './testing/record-and-replay.ts';
import tautologicalTest from './testing/tautological-test.ts';
import testOracle from './testing/test-oracle.ts';
import visualRegressionTesting from './testing/visual-regression-testing.ts';
import alignment from './visual-design/alignment.ts';
import bentoGrid from './visual-design/bento-grid.ts';
import concentricRadii from './visual-design/concentric-radii.ts';
import contrastRatio from './visual-design/contrast-ratio.ts';
import darkModeElevation from './visual-design/dark-mode-elevation.ts';
import kerning from './visual-design/kerning.ts';
import layeredShadows from './visual-design/layered-shadows.ts';
import layoutGrid from './visual-design/layout-grid.ts';
import leading from './visual-design/leading.ts';
import lineLength from './visual-design/line-length.ts';
import negativeSpace from './visual-design/negative-space.ts';
import opticalAlignment from './visual-design/optical-alignment.ts';
import opticalCenter from './visual-design/optical-center.ts';
import proximity from './visual-design/proximity.ts';
import scrim from './visual-design/scrim.ts';
import semanticColorTokens from './visual-design/semantic-color-tokens.ts';
import spacingScale from './visual-design/spacing-scale.ts';
import tabularNumbers from './visual-design/tabular-numbers.ts';
import textWrapBalance from './visual-design/text-wrap-balance.ts';
import tracking from './visual-design/tracking.ts';
import typeScale from './visual-design/type-scale.ts';
import visualHierarchy from './visual-design/visual-hierarchy.ts';
import visualWeight from './visual-design/visual-weight.ts';
import xHeight from './visual-design/x-height.ts';

// Every word, in no order. Add a new word here after creating its file.
export const allTerms: Term[] = [
  codemod,
  customLintRule,
  deadCode,
  deepModule,
  designByContract,
  guardClause,
  invariant,
  makeIllegalStatesUnrepresentable,
  moduleBoundary,
  parseDontValidate,
  preemptivePluralization,
  refinementType,
  singleSourceOfTruth,
  stateMachine,
  accelerationCurve,
  aimAssist,
  animationCancelling,
  anticipation,
  apexHang,
  cameraDamping,
  cameraLookAhead,
  cornerCorrection,
  coyoteTime,
  hitstop,
  impactFrame,
  inputBuffering,
  screenShake,
  squashAndStretch,
  telegraphing,
  variableJumpHeight,
  affordance,
  commandPalette,
  diegeticUi,
  emptyState,
  fittsLaw,
  focusState,
  focusTrap,
  forgivingFormat,
  hicksLaw,
  informationScent,
  inlineValidation,
  inputMask,
  progressiveDisclosure,
  recognitionOverRecall,
  sensibleDefaults,
  thumbZone,
  touchTarget,
  undoOverConfirm,
  duration,
  easingCurve,
  exitAnimation,
  hoverIntent,
  interruptibleAnimation,
  layoutAnimation,
  originAwareAnimation,
  pressFeedback,
  reducedMotion,
  scrollLinkedAnimation,
  sharedElementTransition,
  springAnimation,
  stagger,
  batching,
  codeSplitting,
  coldStart,
  frameBudget,
  framePacing,
  frustumCulling,
  hillClimbing,
  interactionToNextPaint,
  levelOfDetail,
  listVirtualization,
  memoization,
  nPlusOneQuery,
  objectPooling,
  timeSlicing,
  clientSidePrediction,
  debounce,
  entityInterpolation,
  gracefulDegradation,
  lagCompensation,
  layoutShift,
  lazyLoading,
  loadingMasking,
  optimisticUi,
  perceivedLatency,
  prefetching,
  progressiveEnhancement,
  skeletonScreen,
  staleWhileRevalidate,
  throttle,
  blueGreenDeployment,
  canaryRelease,
  ciGate,
  darkLaunch,
  expandAndContract,
  featureFlag,
  previewDeployment,
  reproducibleBuild,
  semanticVersioning,
  atomicity,
  backpressure,
  circuitBreaker,
  deadlockFreedom,
  determinism,
  eventualConsistency,
  exponentialBackoff,
  fixedTimestep,
  idempotency,
  linearizability,
  livelock,
  liveness,
  raceCondition,
  rateLimiting,
  starvation,
  vacuouslyTrue,
  bisect,
  bitForBitIdentical,
  contractTest,
  deterministicSimulationTesting,
  differentialTesting,
  endToEndTest,
  evalTerm,
  flakyTest,
  fuzzing,
  goldenTesting,
  mutationTesting,
  propertyBasedTesting,
  recordAndReplay,
  tautologicalTest,
  testOracle,
  visualRegressionTesting,
  alignment,
  bentoGrid,
  concentricRadii,
  contrastRatio,
  darkModeElevation,
  kerning,
  layeredShadows,
  layoutGrid,
  leading,
  lineLength,
  negativeSpace,
  opticalAlignment,
  opticalCenter,
  proximity,
  scrim,
  semanticColorTokens,
  spacingScale,
  tabularNumbers,
  textWrapBalance,
  tracking,
  typeScale,
  visualHierarchy,
  visualWeight,
  xHeight,
];
