import { useCallback, useContext } from 'react';
import AppContext from '../../context/AppContext';
import { rejectTooLargeFiles } from '../../manager/track/TracksManager';

export default function useGpxImport({ canImport, isTrackFile, onFilesSelected, readFile, saveFiles }) {
    const ctx = useContext(AppContext);

    const importGpxFiles = useCallback(
        async (fileList, folder) => {
            if (canImport?.() === false) {
                return;
            }

            const files = rejectTooLargeFiles(Array.from(fileList || []).filter(isTrackFile), ctx);
            if (files.length === 0) {
                return;
            }

            const selected = files.length === 1;
            const freeNames = onFilesSelected?.(files, folder);

            const readResults = await Promise.allSettled(
                files.map((file, i) => readFile(file, { folder, selected, freeName: freeNames?.[i] }))
            );
            saveFiles(readResults.map((r) => r.value).filter(Boolean));
        },
        [canImport, isTrackFile, onFilesSelected, readFile, saveFiles]
    );

    return { importGpxFiles };
}
