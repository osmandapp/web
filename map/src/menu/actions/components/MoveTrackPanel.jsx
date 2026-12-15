import React, { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import AppContext from '../../../context/AppContext';
import FolderSelectionPanel from '../../../infoblock/components/favorite/structure/FolderSelectionPanel';
import { moveTrack } from '../../../manager/track/SaveTrackManager';

// Folder picker for the Move action of a cloud track; the current folder is shown selected
export default function MoveTrackPanel({ track, onClose }) {
    const ctx = useContext(AppContext);
    const { t } = useTranslation();

    const currentFolder = track.name.split('/').slice(0, -1).join('/');

    async function moveToFolder(group) {
        const folderName = group.fullName ?? group.name;
        onClose();
        if (folderName !== currentFolder) {
            await moveTrack(track.name, folderName, ctx);
        }
    }

    return (
        <FolderSelectionPanel
            isTracks
            title={t('web:move_track')}
            selectedGroup={{ name: currentFolder }}
            onSelect={moveToFolder}
            onClose={onClose}
        />
    );
}
