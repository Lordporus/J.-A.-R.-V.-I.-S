/**
 * loader-state-machine.ts
 *
 * Time-based state orchestrator for the cinematic loader sequence.
 * Returns the current animation phase and a normalized 0–1 progress
 * within that phase, enabling smooth transitions between stages.
 */

// ── State Definitions ───────────────────────────────────────────
export type LoaderState =
    | 'PARTICLE_TUNNEL'
    | 'SPHERE_APPEAR'
    | 'PARTICLE_ATTRACTION'
    | 'SPHERE_BUILD'
    | 'CAMERA_APPROACH'
    | 'SYSTEM_ONLINE'
    | 'HERO_REVEAL';

export interface StateInfo {
    state: LoaderState;
    /** 0–1 progress within the current state */
    progress: number;
    /** Total normalized progress across all states (0–1) */
    totalProgress: number;
}

// ── Timeline Configuration ──────────────────────────────────────
const TIMELINE: { state: LoaderState; start: number; end: number }[] = [
    { state: 'PARTICLE_TUNNEL', start: 0, end: 3 },
    { state: 'SPHERE_APPEAR', start: 3, end: 5 },
    { state: 'PARTICLE_ATTRACTION', start: 5, end: 8 },
    { state: 'SPHERE_BUILD', start: 8, end: 10 },
    { state: 'CAMERA_APPROACH', start: 10, end: 12.5 },
    { state: 'SYSTEM_ONLINE', start: 12.5, end: 14.5 },
    { state: 'HERO_REVEAL', start: 14.5, end: 16 },
];

const TOTAL_DURATION = TIMELINE[TIMELINE.length - 1].end;

// ── State Resolution ────────────────────────────────────────────

/**
 * Returns the current loader state and progress based on elapsed time.
 */
export function getState(elapsed: number): StateInfo {
    const totalProgress = Math.min(elapsed / TOTAL_DURATION, 1.0);

    for (const stage of TIMELINE) {
        if (elapsed < stage.end) {
            const stageElapsed = elapsed - stage.start;
            const stageDuration = stage.end - stage.start;
            const progress = Math.max(0, Math.min(stageElapsed / stageDuration, 1.0));

            return { state: stage.state, progress, totalProgress };
        }
    }

    return { state: 'HERO_REVEAL', progress: 1.0, totalProgress: 1.0 };
}

/**
 * Returns the total timeline duration in seconds.
 */
export function getTotalDuration(): number {
    return TOTAL_DURATION;
}
