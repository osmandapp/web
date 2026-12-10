import React, { useContext, useEffect, useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { NorthEast, SouthEast } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../context/AppContext';
import { applySrtmElevation, eligibleToApplySrtm } from '../../../manager/track/TracksManager';
import { applyAnalysisAnswer } from '../../../context/TracksRoutingCache';
import { formatDistance, formatDuration, routeStats } from '../tabs/planRouteStats';
import { ReactComponent as PlanRouteIcon } from '../../../assets/menu/ic_action_plan_route.svg';

// PROTOTYPE #3480: the two lines under the track name while a route is planned (iOS PlanRouteTopPartView):
// "6.94 km • 32 min. (00:21)" and "↗ 0 m ↘ 2 m". iOS adds "| 4 m • 180°" (to the map centre); it does not fit
// here, so the web shows it under the cursor (LocalClientTrackLayer).
export default function PlanRouteSummary({ track }) {
    const ctx = useContext(AppContext);
    const { t, i18n } = useTranslation();
    // auto-srtm, as GeneralInfo does for an open track (the Plan route Analyze tab has no GeneralInfo)
    useEffect(() => {
        if (eligibleToApplySrtm({ track: ctx.selectedGpxFile })) {
            const copy = { ...ctx.selectedGpxFile };
            ctx.setSelectedGpxFile((o) => ({ ...o, isSrtmApplied: true }));
            applySrtmElevation({ track: copy, setLoading: () => {} }).then((success) =>
                applyAnalysisAnswer(ctx, success)
            );
        }
    }, [ctx.selectedGpxFile.name, ctx.selectedGpxFile.analysis]);

    const stats = useMemo(() => routeStats(track), [track]);

    const total = formatDistance(ctx, t, stats.distance || 0);
    const [number, ...unit] = total.split(' ');
    const showsTime = stats.duration > 0;
    const arrival = showsTime
        ? new Date(Date.now() + stats.duration * 1000).toLocaleTimeString(i18n.language, {
              hour: '2-digit',
              minute: '2-digit',
          })
        : null;

    const secondary = { color: 'var(--text-secondary)' };
    return (
        <Box
            id="se-plan-route-summary"
            sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2, pt: 0.5, pb: 1.5 }}
        >
            <PlanRouteIcon style={{ width: 24, height: 24, flex: 'none', fill: 'var(--selected-color)' }} />
            <Box sx={{ minWidth: 0, fontVariantNumeric: 'tabular-nums' }}>
                <Typography id="se-plan-route-summary-total" noWrap sx={{ fontSize: 16, lineHeight: '22px' }}>
                    {number}
                    <Box component="span" sx={secondary}>
                        {' ' + unit.join(' ')}
                    </Box>
                    {showsTime && (
                        <Box component="span" sx={secondary}>
                            {'  •  '}
                            <Box component="span" sx={{ color: 'var(--text-primary)' }}>
                                {formatDuration(t, stats.duration)}
                            </Box>
                            {` (${arrival})`}
                        </Box>
                    )}
                </Typography>
                <Typography
                    id="se-plan-route-summary-details"
                    noWrap
                    sx={{ fontSize: 14, lineHeight: '20px', display: 'flex', alignItems: 'center', ...secondary }}
                >
                    <NorthEast sx={{ fontSize: 14, mr: 0.5 }} />
                    {formatDistance(ctx, t, stats.uphill ?? 0)}
                    <SouthEast sx={{ fontSize: 14, ml: 1.5, mr: 0.5 }} />
                    {formatDistance(ctx, t, stats.downhill ?? 0)}
                </Typography>
            </Box>
        </Box>
    );
}
