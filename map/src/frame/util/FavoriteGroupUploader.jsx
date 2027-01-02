import React, { useContext, useEffect, useState } from 'react';
import AppContext, { OBJECT_TYPE_FAVORITE } from '../../context/AppContext';
import { cloneTrackObject, useMutator } from '../../util/Utils';
import TracksManager, { isEmptyTrack, NFC_FORM, rejectTooLargeFiles } from '../../manager/track/TracksManager';
import { styled } from '@mui/material/styles';
import {
    createFavGroupFreeName,
    DEFAULT_FAV_GROUP_NAME,
    DEFAULT_GROUP_NAME_POINTS_GROUPS,
    isFavGroupExists,
    saveFavoriteGroup,
} from '../../manager/FavoritesManager';
import ImportFavoriteDialog from '../../dialogs/favorites/ImportFavoriteDialog';
import ImportAsTrackDialog from '../../dialogs/favorites/ImportAsTrackDialog';
import cloneDeep from 'lodash-es/cloneDeep';
import { CLOUD_TRACK_ACCEPT } from '../../util/hooks/useCloudGpxImport';
import { refreshGlobalFiles } from '../../manager/track/SaveTrackManager';

export default function FavoriteGroupUploader({ children }) {
    const ctx = useContext(AppContext);
    const [uploadedFiles, mutateUploadedFiles] = useMutator({});
    const [importFile, setImportFile] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
    const [importFavoriteGroup, setImportFavoriteGroup] = useState(false);
    const [openImportAsTrackDialog, setOpenImportAsTrackDialog] = useState(null);

    function preparedCurrentFile(track, newGroupName) {
        let pointsGroups = cloneDeep(track.pointsGroups);
        let newGroup = pointsGroups[newGroupName];
        let newTrack = cloneTrackObject(track);
        newTrack.pointsGroups = {};
        newTrack.pointsGroups[newGroupName] = newGroup;
        newTrack.wpts = newTrack.wpts.filter((w) => w.category === newGroupName);

        return newTrack;
    }

    useEffect(() => {
        const fileNames = Object.keys(uploadedFiles);
        if (fileNames.length === 0) {
            return;
        }
        const saves = [];
        for (const fileName of fileNames) {
            const track = uploadedFiles[fileName].track;
            const pointsGroups = track.pointsGroups;
            const hasSeveralGroups = Object.keys(pointsGroups).length > 1;
            for (const group of Object.values(pointsGroups)) {
                const groupName = group.name !== DEFAULT_GROUP_NAME_POINTS_GROUPS ? group.name : DEFAULT_FAV_GROUP_NAME;
                const newGroupName = createFavGroupFreeName(groupName, ctx.favorites?.groups);
                if (importFavoriteGroup) {
                    renameGroup(track, newGroupName, importFile.oldName);
                }
                const updatedTrack = hasSeveralGroups ? preparedCurrentFile(track, newGroupName) : track;
                saves.push(saveFavoriteGroup(updatedTrack, newGroupName, ctx, { refresh: false }));
            }
        }
        mutateUploadedFiles((o) => fileNames.forEach((fileName) => delete o[fileName]));
        setImportFile(null);
        setImportFavoriteGroup(false);
        Promise.allSettled(saves)
            .then((saveResults) => {
                if (saveResults.some((r) => r.value)) {
                    return refreshGlobalFiles({ ctx, type: OBJECT_TYPE_FAVORITE });
                }
            })
            .catch((e) => console.error('Failed to refresh favorites after import', e))
            .finally(() => ctx.setFavLoading(false));
    }, [uploadedFiles]);

    useEffect(() => {
        if (importFavoriteGroup) {
            const track = { ...importFile.track, name: importFile.name };
            const selected = true;
            mutateUploadedFiles((o) => (o[importFile.name] = { track, selected }));
        }
    }, [importFavoriteGroup]);

    function renameGroup(track, newName, oldName) {
        let pointsGroups = track.pointsGroups;
        let newGroup = pointsGroups[oldName];
        newGroup.name = newName;
        newGroup.ext.name = newName;
        track.wpts.forEach((w) => (w.category = newName));

        delete pointsGroups[oldName];
        pointsGroups[newName] = newGroup;

        return pointsGroups;
    }

    const fileSelected = async (e) => {
        ctx.setFavLoading(true);
        const selected = e.target.files.length === 1;
        const files = rejectTooLargeFiles(Array.from(e.target.files), ctx);
        const readResults = await Promise.allSettled(files.map((file) => readFavoriteFile(file, selected)));
        const readyFiles = readResults.map((r) => r.value).filter((f) => f?.track);
        if (readyFiles.length > 0) {
            mutateUploadedFiles((o) => readyFiles.forEach(({ name, track }) => (o[name] = { track, selected })));
        } else if (!readResults.some((r) => r.value?.importAsTrack)) {
            // the import-as-track dialog turns the loading off when it closes
            ctx.setFavLoading(false);
        }
    };

    async function readFavoriteFile(file, selected) {
        const track = await TracksManager.getTrackData(file);
        if (!track) {
            ctx.setTrackErrorMsg({
                title: 'Import error',
                msg: `Unable to import ${file.name}`,
            });

            return null;
        }
        if (isEmptyTrack(track, true, false)) {
            setOpenImportAsTrackDialog({ track, fileName: file.name });

            return { importAsTrack: true };
        }
        setNfcGroupNames(track);
        let hasNewGroup = false;
        for (const name of Object.keys(track.pointsGroups)) {
            const groupName = name !== DEFAULT_GROUP_NAME_POINTS_GROUPS ? name : DEFAULT_FAV_GROUP_NAME;
            if (isFavGroupExists(groupName, ctx.favorites.groups)) {
                if (selected) {
                    setImportFile({
                        name: groupName,
                        oldName: name ?? DEFAULT_GROUP_NAME_POINTS_GROUPS,
                        track: track,
                    });
                    setOpenDialog(true);
                } else {
                    ctx.setTrackErrorMsg({
                        title: 'Import error',
                        msg: `Favorite group ${groupName} already exist`,
                    });
                }
            } else {
                track.name = groupName;
                hasNewGroup = true;
            }
        }

        return hasNewGroup ? { name: file.name, track } : null;
    }

    const HiddenInput = styled('input')({ display: 'none' });

    return (
        <>
            <label htmlFor="se-upload-fav-group">
                <HiddenInput
                    id="se-upload-fav-group"
                    accept={CLOUD_TRACK_ACCEPT}
                    multiple
                    type="file"
                    onChange={fileSelected}
                />
                {children}
            </label>
            {openDialog && importFile && (
                <ImportFavoriteDialog
                    setOpenDialog={setOpenDialog}
                    setImportFavoriteGroup={setImportFavoriteGroup}
                    name={importFile.name}
                />
            )}
            {openImportAsTrackDialog && (
                <ImportAsTrackDialog
                    setOpenDialog={(open) => {
                        if (!open) {
                            ctx.setFavLoading(false);
                            setOpenImportAsTrackDialog(null);
                        }
                    }}
                    track={openImportAsTrackDialog.track}
                    fileName={openImportAsTrackDialog.fileName}
                />
            )}
        </>
    );
}

function setNfcGroupNames(track) {
    const groups = track.pointsGroups ?? {};
    const points = [...(track.wpts ?? []), ...Object.values(groups).flatMap((group) => group.points ?? [])];
    points.forEach((point) => {
        if (point.category) {
            point.category = point.category.normalize(NFC_FORM);
        }
    });
    for (const [name, group] of Object.entries(groups)) {
        const nfcName = name.normalize(NFC_FORM);
        if (nfcName !== name) {
            group.name = nfcName;
            if (group.ext) {
                group.ext.name = nfcName;
            }
            delete groups[name];
            groups[nfcName] = group;
        }
    }
}
