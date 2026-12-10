import { useContext, useEffect, useRef } from 'react';
import AppContext from '../../context/AppContext';
import useLocalGpxImport from '../../util/hooks/useLocalGpxImport';
import { TRACKS_DB_NAME } from '../../util/appDataVersion';
import { startEdit, updateLocalTrack, updateTrackInfoBlock } from './PlanRouteMenu';

// Prototype #3479/#2107/#3480 (do not merge): /map/plan/?demo=ski or ?demo=route opens a demo track
// without a manual import. An existing local track with the demo name is opened as it is;
// otherwise the GPX is imported as a new local track (never overwriting another one).
const DEMOS = {
    ski: { name: '2025-12-28_skiing_Sun', url: `${process.env.PUBLIC_URL}/proto-skiing.gpx` },
    route: { name: 'Demo route', url: `${process.env.PUBLIC_URL}/proto-planroute.gpx` },
};
// read at start: the router drops the query string before the Plan route menu mounts
const WANTED = DEMOS[new URLSearchParams(window.location.search).get('demo')];

// number of local tracks stored in the browser; the demo waits until all of them are loaded,
// because a track saved before that takes the slot of a stored one
async function storedTracksCount() {
    const dbs = (await indexedDB.databases?.()) ?? [];
    if (!dbs.some((d) => d.name === TRACKS_DB_NAME)) {
        return 0;
    }
    return new Promise((resolve) => {
        const req = indexedDB.open(TRACKS_DB_NAME);
        req.onerror = () => resolve(0);
        req.onsuccess = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains('local_tracks')) {
                db.close();
                resolve(0);
                return;
            }
            const count = db.transaction('local_tracks').objectStore('local_tracks').count();
            count.onsuccess = () => {
                db.close();
                resolve(count.result);
            };
            count.onerror = () => {
                db.close();
                resolve(0);
            };
        };
    });
}

export default function ProtoDemoLoader() {
    const ctx = useContext(AppContext);
    const { importGpxFiles } = useLocalGpxImport();
    const done = useRef(false);

    useEffect(() => {
        if (!WANTED || done.current) {
            return;
        }
        let cancelled = false;
        storedTracksCount().then(async (stored) => {
            if (cancelled || done.current || (ctx.localTracks?.length ?? 0) < stored) {
                return; // wait for the stored tracks
            }
            done.current = true;
            const ref = ctx.localTracks.find((t) => t?.name === WANTED.name);
            if (ref) {
                startEdit(ctx);
                updateLocalTrack(ref, ctx);
                updateTrackInfoBlock(ctx);
                ctx.setSelectedLocalTrackObj({ ...ref });
                return;
            }
            const blob = await fetch(WANTED.url).then((r) => r.blob());
            importGpxFiles([new File([blob], `${WANTED.name}.gpx`, { type: 'application/gpx+xml' })]);
        });
        return () => {
            cancelled = true;
        };
    }, [ctx.localTracks]);

    return null;
}
