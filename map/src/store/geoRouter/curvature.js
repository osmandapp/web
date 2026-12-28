export const PREFER_CURVY = 'prefer_curvy';
export const PREFER_VERY_CURVY = 'prefer_very_curvy';

export const CURVY_MODE_OFF = 'off';
export const CURVY_MODES = [CURVY_MODE_OFF, PREFER_CURVY, PREFER_VERY_CURVY];

// by the curvature class of the road, 0 - straight
export const CURVATURE_COLORS = ['#9aa7b3', '#f2c200', '#f58a00', '#e0301e', '#8e0f6b'];

export function hasCurvyParams(params) {
    return !!params?.[PREFER_CURVY] && !!params?.[PREFER_VERY_CURVY];
}

export function getCurvyMode(params) {
    if (params?.[PREFER_CURVY]?.value) return PREFER_CURVY;
    if (params?.[PREFER_VERY_CURVY]?.value) return PREFER_VERY_CURVY;

    return CURVY_MODE_OFF;
}

export function withCurvyMode(params, mode) {
    return {
        ...params,
        [PREFER_CURVY]: { ...params[PREFER_CURVY], value: mode === PREFER_CURVY },
        [PREFER_VERY_CURVY]: { ...params[PREFER_VERY_CURVY], value: mode === PREFER_VERY_CURVY },
    };
}
