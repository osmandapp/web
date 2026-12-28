import { abortApiRequest, apiGet, apiPost } from '../util/HttpApi';
import { quickNaNfix } from '../util/Utils';
import { FILE_WAS_DELETED } from './GlobalManager';
import { getShare, getTrackKey, isSameTrack } from './track/TracksManager';

const SHARE_FILE_INFO_ABORT_KEY = 'share-file-info';

export async function getShareFileInfo({ file, ctx }) {
    //get share file info only if file is shared
    if (!getShare(file, ctx)) {
        abortApiRequest(SHARE_FILE_INFO_ABORT_KEY);
        ctx.setShareFile({
            mainFile: file,
            sharedObj: null,
        });
        return;
    }
    const res = await apiGet(`${process.env.REACT_APP_USER_API_SITE}/share/get-share-file-info`, {
        abortControllerKey: SHARE_FILE_INFO_ABORT_KEY,
        params: {
            fileName: file.name,
            fileType: file.type,
            createIfNotExists: true,
        },
    });
    if (res.ok) {
        const shareFile = await res.json();
        ctx.setShareFile({
            mainFile: file,
            sharedObj: shareFile,
        });
    }
}

export async function generateLink({ file, publicAccess }) {
    const res = await apiPost(`${process.env.REACT_APP_USER_API_SITE}/share/generate-link`, '', {
        params: {
            fileName: file.name,
            fileType: file.type,
            publicAccess,
        },
    });
    if (res.ok) {
        return await res.json();
    } else {
        return null;
    }
}

export async function sendRequest(uuid, userName) {
    const res = await apiGet(`${process.env.REACT_APP_USER_API_SITE}/share/request-access`, {
        params: {
            uuid,
            nickname: userName,
        },
    });
    return res.ok;
}

export async function updateRequests(list, fileId) {
    const requests = list.reduce((req, lItem) => {
        req[lItem.id] = lItem.type;
        return req;
    }, {});
    const res = await apiPost(`${process.env.REACT_APP_USER_API_SITE}/share/update-requests`, requests, {
        params: {
            fileId,
        },
    });
    if (res.ok) {
        return await res.json();
    } else {
        return null;
    }
}

export async function updateUserRequests(ctx) {
    const { updatedRequestList } = ctx;
    const fileIds = new Set(updatedRequestList.map((request) => request.fileId));
    for (const fileId of fileIds) {
        const requests = updatedRequestList.filter((request) => request.fileId === fileId);
        const updatedFile = await updateRequests(requests, fileId);
        if (updatedFile) {
            ctx.setUpdatedRequestList((prev) => prev.filter((request) => !requests.includes(request)));
            ctx.setShareFile((prev) =>
                prev?.sharedObj?.file?.id === updatedFile.id ? withSharedFile(prev, updatedFile) : prev
            );
        }
    }
}

function withSharedFile(shareFile, file) {
    return { ...shareFile, sharedObj: { ...shareFile.sharedObj, file } };
}

export async function changeShareTypeFile({ file, shareType, ctx }) {
    const res = await apiGet(`${process.env.REACT_APP_USER_API_SITE}/share/change-share-type`, {
        params: {
            filePath: file.name,
            fileType: file.type,
            shareType: shareType,
            createIfNotExists: true,
        },
    });
    if (res.ok) {
        ctx.setShareFilesCache((prev) => ({ ...prev, [getTrackKey(file)]: shareType }));
        const text = await res.text();
        try {
            const updatedFile = JSON.parse(quickNaNfix(text));
            ctx.setShareFile((prev) => (isSameTrack(prev?.mainFile, file) ? withSharedFile(prev, updatedFile) : prev));
        } catch (error) {
            const textLower = text.toLowerCase();
            if (textLower === FILE_WAS_DELETED) {
                ctx.setShareFile((prev) => (isSameTrack(prev?.mainFile, file) ? { ...prev, sharedObj: null } : prev));
            } else {
                console.log('Error parsing share file:', text);
            }
        }
    }
}

export async function getShareWithMe({ type }) {
    const res = await apiGet(`${process.env.REACT_APP_USER_API_SITE}/share/get-shared-with-me`, {
        params: {
            type,
        },
    });
    if (res.ok) {
        return await res.json();
    }
    return null;
}

export async function deleteSharedWithMe(name, type) {
    const res = await apiPost(`${process.env.REACT_APP_USER_API_SITE}/share/remove-shared-with-me-file`, name, {
        params: {
            type,
        },
    });
    return res.ok;
}

export async function saveSharedFileToCloud(file, fileName) {
    const originalName = file.name;
    const newName = fileName;
    const names = [originalName, newName];
    const res = await apiPost(`${process.env.REACT_APP_USER_API_SITE}/share/save-shared-file`, names, {
        params: {
            type: file.type,
        },
    });
    return res.ok;
}
