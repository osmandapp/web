import { useContext, useEffect, useRef } from 'react';
import AppContext from '../../context/AppContext';
import useLocalGpxImport from '../../util/hooks/useLocalGpxImport';
import { startEdit, updateLocalTrack, updateTrackInfoBlock } from './PlanRouteMenu';

// Prototype #3479/#2107: /map/plan/?demo=ski opens a real recorded track without a manual import.
const DEMO_NAME = '2025-12-28_skiing_Sun';
const DEMO_URL = `${process.env.PUBLIC_URL}/proto-skiing.gpx`;
// read at start: the router drops the query string before the Plan route menu mounts
const WANTED = new URLSearchParams(window.location.search).get('demo') === 'ski';

export default function ProtoDemoLoader() {
    const ctx = useContext(AppContext);
    const { importGpxFiles } = useLocalGpxImport();
    const done = useRef(false);

    useEffect(() => {
        if (!WANTED || done.current) {
            return;
        }
        // local tracks come from the browser storage a moment after start
        const timer = setTimeout(async () => {
            if (done.current) {
                return;
            }
            done.current = true;
            const ref = ctx.localTracks.find((t) => t?.name === DEMO_NAME);
            if (ref) {
                startEdit(ctx);
                updateLocalTrack(ref, ctx);
                updateTrackInfoBlock(ctx);
                ctx.setSelectedLocalTrackObj({ ...ref });
                return;
            }
            const blob = await fetch(DEMO_URL).then((r) => r.blob());
            importGpxFiles([new File([blob], `${DEMO_NAME}.gpx`, { type: 'application/gpx+xml' })]);
        }, 1500);
        return () => clearTimeout(timer);
    }, [ctx.localTracks]);

    return null;
}
