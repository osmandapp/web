import { useCallback, useContext, useEffect } from 'react';
import AppContext from '../../context/AppContext';
import TracksManager, { GPX_FILE_EXT, NFC_FORM } from '../../manager/track/TracksManager';
import { saveTrackToLocal } from '../../manager/track/SaveTrackManager';
import useGpxImport from './useGpxImport';
import i18n from '../../i18n';
import { useMutator } from '../Utils';

export default function useLocalGpxImport() {
    const ctx = useContext(AppContext);
    const [uploadedFiles, mutateUploadedFiles] = useMutator({});

    const readFile = useCallback(async (file, { selected }) => {
        const track = await TracksManager.getTrackData(file);
        if (track) {
            track.name = (file.name.substring(0, file.name.lastIndexOf('.')) || file.name).normalize(NFC_FORM);
            return { track, selected, name: file.name };
        }
        ctx.setTrackErrorMsg({
            title: i18n.t('web:import_error_title'),
            msg: i18n.t('web:import_error_msg', { name: file.name }),
        });
    }, []);

    const saveFile = useCallback(
        (uploadedFile) => {
            saveTrackToLocal({
                ctx,
                overwrite: false,
                track: uploadedFile.track,
                selected: uploadedFile.selected,
            });
        },
        [ctx]
    );

    const saveFiles = useCallback(
        (files) => mutateUploadedFiles((o) => files.forEach((file) => (o[file.name] = file))),
        [mutateUploadedFiles]
    );

    useEffect(() => {
        for (const file in uploadedFiles) {
            saveFile(uploadedFiles[file]);
            mutateUploadedFiles((o) => delete o[file]);
            break; // process 1 file per 1 render
        }
    }, [saveFile, uploadedFiles, mutateUploadedFiles]);

    return useGpxImport({
        isTrackFile: isLocalTrackFile,
        readFile,
        saveFiles,
    });
}

function isLocalTrackFile(file) {
    return file?.name?.toLowerCase().endsWith(GPX_FILE_EXT);
}
