import GeneralInfoTab from './GeneralInfoTab';
import React from 'react';
import { Tab } from '@mui/material';
import i18n from 'i18next';
import PointsTab from './PointsTab';
import TurnsTab from './TurnsTab';
import TrackSegmentsTab from './TrackSegmentsTab';
import WaypointsTab from './WaypointsTab';
import PoiTab from './PoiTab';
import PlanRouteAnalyzeTab from './PlanRouteAnalyzeTab';
import TrackInProgressTab from './TrackInProgressTab';
import { hasSegmentTurns } from '../../../manager/track/TracksManager';
import { isCloudTrack, isLocalTrack, isRouteTrack, isTravelTrack } from '../../../context/AppContext';

export const TRACK_TAB_IDS = {
    GENERAL: 'general',
    TRACK: 'track',
    POINTS: 'points',
    TURNS: 'turns',
    ANALYZE: 'analyze',
};

// keep selenium ids stable for the renamed Plan Route tabs
const STABLE_TESTIDS = { POI: 'points', Analyze: 'overview', Route: 'track' };

export default class TrackTabList {
    state = {
        tabs: null,
        tabList: [],
        defaultTab: TRACK_TAB_IDS.GENERAL,
    };

    create(ctx, setShowInfoBlock) {
        let tabs = {};
        const TAB_LABEL_KEYS = {
            Info: 'shared_string_overview',
            Track: 'shared_string_gpx_track',
            Points: 'shared_string_gpx_points',
        };

        if (isLocalTrack(ctx) && ctx.createTrack?.enable) {
            // Plan Route editing (#3480): iOS order POI / Analyze / Route, Route opens first
            tabs.POI = <PoiTab key={TRACK_TAB_IDS.POINTS} />;
            tabs.Analyze = <PlanRouteAnalyzeTab key={TRACK_TAB_IDS.GENERAL} />;
            tabs.Route = <PointsTab key={TRACK_TAB_IDS.TRACK} />;
            // no Turns here: iOS Plan route has no such tab (turns stay for routes and opened tracks)
            this.state.defaultTab = TRACK_TAB_IDS.TRACK;
            return this.toTabList(tabs, TAB_LABEL_KEYS, true);
        }

        if (isLocalTrack(ctx)) {
            // a local track opened without the editor (preview), Android/iOS track menu order: Overview (turns are
            // a section there), Track (segments, iOS OATrackMenuTabSegments), Points = the Plan route POI tab,
            // Analyze = the Plan route Analyze tab
            tabs.Overview = <GeneralInfoTab key={TRACK_TAB_IDS.GENERAL} />;
            tabs.Track = <TrackSegmentsTab key={TRACK_TAB_IDS.TRACK} />;
            tabs.Points = <PoiTab key={TRACK_TAB_IDS.POINTS} />;
            tabs.Analyze = <PlanRouteAnalyzeTab key={TRACK_TAB_IDS.ANALYZE} />;
            this.state.defaultTab = TRACK_TAB_IDS.GENERAL;
            return this.toTabList(tabs, TAB_LABEL_KEYS, true);
        }

        tabs.Overview = <GeneralInfoTab key={TRACK_TAB_IDS.GENERAL} />;
        if (!isTravelTrack(ctx)) {
            tabs.Track = <TrackInProgressTab key={TRACK_TAB_IDS.TRACK} />;
        }

        tabs.Points = <WaypointsTab key={TRACK_TAB_IDS.POINTS} />;

        if (!isCloudTrack(ctx) && (isRouteTrack(ctx) || hasSegmentTurns({ track: ctx.selectedGpxFile }))) {
            tabs.Turns = <TurnsTab key={TRACK_TAB_IDS.TURNS} />;
        }

        return this.toTabList(tabs, TAB_LABEL_KEYS);
    }

    toTabList(tabs, TAB_LABEL_KEYS, compact = false) {
        const list = [].concat(
            Object.keys(tabs).map((item) => (
                <Tab
                    testid={`se-tab-${(STABLE_TESTIDS[item] ?? item).toLowerCase()}`}
                    value={tabs[item].key + ''}
                    label={TAB_LABEL_KEYS[item] ? i18n.t(TAB_LABEL_KEYS[item]) : item}
                    key={'tab:' + item}
                    sx={compact ? { minWidth: 0, flex: 1, px: 1 } : undefined}
                />
            ))
        );

        this.state.tabList = list;
        this.state.tabs = tabs;

        return this.state;
    }
}
