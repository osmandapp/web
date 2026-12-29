import { abortApiRequest, apiGet, apiPost } from '../util/HttpApi';
import { quickNaNfix } from '../util/Utils';
import { FILE_WAS_DELETED } from './GlobalManager';
import {
    APPROVED_ACCESS_TYPE,
    APPROVED_ACCESS_TYPE_SERVER,
    BLOCKED_ACCESS_TYPE,
    PENDING_ACCESS_TYPE,
} from '../menu/share/shareConstants';
import { getShare, getShareCacheKey, isSameTrack } from './track/TracksManager';

const SHARE_FILE_INFO_ABORT_KEY = 'share-file-info';
const sendingFileIds = new Set();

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
    const fileIds = [...new Set(ctx.updatedRequestList.map((request) => request.fileId))];
    await Promise.all(
        fileIds.filter((fileId) => !sendingFileIds.has(fileId)).map((fileId) => sendFileRequests(fileId, ctx))
    );
}

async function sendFileRequests(fileId, ctx) {
    const requests = ctx.updatedRequestList.filter((request) => request.fileId === fileId);
    let updatedFile = null;
    sendingFileIds.add(fileId);
    try {
        updatedFile = await updateRequests(requests, fileId);
    } finally {
        sendingFileIds.delete(fileId);
    }
    if (updatedFile) {
        ctx.setUpdatedRequestList((prev) => prev.filter((request) => !requests.includes(request)));
        ctx.setShareFile((prev) =>
            prev?.sharedObj?.file?.id === updatedFile.id
                ? withSharedFile(prev, { ...updatedFile, publicAccess: prev.sharedObj.file.publicAccess })
                : prev
        );
    } else {
        ctx.setUpdatedRequestList((prev) =>
            prev.some((request) => request.fileId === fileId && !requests.includes(request)) ? [...prev] : prev
        );
    }
}

export function groupUsersByAccess({ id, accessRecords }, updatedRequestList) {
    const decisions = Object.fromEntries(
        updatedRequestList.filter((request) => request.fileId === id).map((request) => [request.id, request.type])
    );
    const groupedUsers = {
        [APPROVED_ACCESS_TYPE]: [],
        [PENDING_ACCESS_TYPE]: [],
        [BLOCKED_ACCESS_TYPE]: [],
    };
    accessRecords.forEach((user) => {
        const userAccess = user.access.toLowerCase();
        const serverType = APPROVED_ACCESS_TYPE_SERVER.includes(userAccess) ? APPROVED_ACCESS_TYPE : userAccess;
        groupedUsers[decisions[user.id] ?? serverType]?.push(user);
    });

    return groupedUsers;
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
        ctx.setShareFilesCache((prev) => ({ ...prev, [getShareCacheKey(file)]: shareType !== 'private' }));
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

    return res.ok;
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
