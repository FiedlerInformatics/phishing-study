// The root mean square of successive differences between normal heartbeats (RMSSD)
// is obtained by first calculating each successive time difference between heartbeats in ms.
// Then, each of the values is squared and the result is averaged before the square root of the total is obtained.
// "An Overview of Heart Rate Variability Metrics and Norms", Shaffer & Ginsberg

import { 
    WINDOW_SEC, 
    HR_FACTOR,
    RMSSD_FACTOR,
    MIN_RR_PER_WINDOW,
    MIN_BASELINE_WINDOWS,
    MIN_CONTACT_RATIO,
    MAX_ARTIFACT_RATIO 
} from "./studyConfig";

const RR_MIN_MS = 300;

