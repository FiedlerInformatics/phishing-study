export const STRESS_FIRST = false;

export const FIRST_CONDITION = STRESS_FIRST ? 'stress' : 'stressless';
export const SECOND_CONDITION = STRESS_FIRST ? 'stressless' : 'stress';

export const WARNING_GROUP = true;

export const WINDOW_SEC = 10;             // Fensterlänge
export const HR_FACTOR = 1.3;             // HR-Flag: MeanHR > 1,3 × T_HR
export const RMSSD_FACTOR = 0.5;          // RMSSD-Flag: RMSSD < 0,5 × T_RMSSD
export const BASELINE_DISCARD_SEC = 60;   // Einschwingzeit am Videoanfang
export const MIN_RR_PER_WINDOW = 8;       // weniger RR = Fenster ungültig
export const MIN_BASELINE_WINDOWS = 12;   // von 24; sonst Thresholds NULL
export const WARN_MIN_LEVEL = 1;          // 1 = ab mittel, 2 = nur hoch

export const MIN_CONTACT_RATIO = 0.95;
export const MAX_ARTIFACT_RATIO = 0.1;