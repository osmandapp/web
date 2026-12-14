// AppContext pulls in the whole app - unit tests only need the track-type helpers and a context for AppContext.Provider
const { createContext } = require('react');

const OBJECT_TYPE_LOCAL_TRACK = 'local_track';
const OBJECT_TYPE_CLOUD_TRACK = 'cloud_track';
const OBJECT_TYPE_FAVORITE = 'favorite';

module.exports = {
    __esModule: true,
    default: createContext(),
    OBJECT_TYPE_LOCAL_TRACK,
    OBJECT_TYPE_CLOUD_TRACK,
    OBJECT_TYPE_FAVORITE,
    FAVORITES_URL_PARAM_FOLDER: 'folder',
    FAVORITES_URL_PARAM_SHARE: 'share',
    isLocalTrack: (ctx) => ctx.currentObjectType === OBJECT_TYPE_LOCAL_TRACK,
    isCloudTrack: (ctx) => ctx.currentObjectType === OBJECT_TYPE_CLOUD_TRACK,
    collator: new Intl.Collator(undefined, { numeric: true }),
};
