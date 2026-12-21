'use strict';

const { TextDecoder, TextEncoder } = require('node:util');

// missing in jsdom, used by the app code (e.g. gzip of the .info payload) and by Leaflet (svg support check)
global.TextEncoder = global.TextEncoder ?? TextEncoder;
global.TextDecoder = global.TextDecoder ?? TextDecoder;
SVGSVGElement.prototype.createSVGRect ??= () => ({ x: 0, y: 0, width: 0, height: 0 });
// missing in jsdom: the app gzips a downloaded file again before it uploads it
Blob.prototype.arrayBuffer ??= function () {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsArrayBuffer(this);
    });
};

// the app builds request urls from this - nothing is ever requested, the host is a placeholder
process.env.REACT_APP_USER_API_SITE = 'https://api.test';
process.env.REACT_APP_GPX_API = 'https://api.test';
// as in map/.env*: an OSRM route longer than this is not approximated
process.env.REACT_APP_MAX_APPROXIMATE_KM = '100';

// the local tracks storage is real in tests: give every suite an empty in-memory indexedDB,
// the tests of the storage itself install their own records with fakeIndexedDbStore()
const { fakeIndexedDbStore } = require('./indexedDb');

fakeIndexedDbStore();
