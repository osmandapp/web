import md5 from 'blueimp-md5';
import { globalNavigate } from '../App';
import { LOGIN_LOGOUT_URL } from '../manager/AccountManager';
import { quickNaNfix, seleniumUpdateActivity } from './Utils';

/*
    The idea: wrap all API requests and handle auth-failed-to-logout answers

    The concept:

        universal wrapper for axios/fetch functions (HttpApi.js)
            &&
        global component for react-route nagivate from everywhere (inside App.js)
            ==
        catch "auth-failed" from API and do react-route to "login-logout" (from AccountManager)

        Notes:

            login-logout is a login page with #logout hash to handle logout (LOGIN_LOGOUT_URL)
            default behavior: assume any 302-redirect as auth-failed => remote-logout
            you can make any logic to detect API remote-logout answers

    Usage as http-wrappers:

        import { apiGet, apiPost } from 'utils/HttpApi';

        call apiGet(url, options) instead of fetch() or axios() or axios.get()
        call apiPost(url, data, options) instead of axios.post()

        call quickNaNfix(badString) fix NaN(s) before JSON.parse() (Utils.js)

    Read more details below.
*/

/*
    Universal wrapper replaces fetch() and axios() / axios.get() / axios.post()

    Any 302 redirects cause navigate to login-logout (default)

    Compatibility:

        fetch: fully compatible, return original json/text/blob

        axios: apiGet() support POST as { data }
        axios: apiGet() support POST as { method: 'post' }
        axios: apiGet() auto-detect-parse JSON into response.data
        axios: apiGet() support single-parameter call like axios({ url, ... })
        axios: apiGet() support { responseType: 'blob' } to force binary data return
        axios: apiGet() support { params } to make query string for GET/POST requests
        axios: apiGet() fill axios-style headers['xxx'] from fetch.response.headers.forEach()
        axios: apiGet() return http-error { data = body (text) } if option { dataOnErrors } set (axios-style)

        axios: apiPost() auto-detect JSON from post.data and stringify it
        axios: apiPost() auto-detect post.data Content-Type (text/json/FormData)
        axios: apiPost() Content-Type header in options might be overriden by data auto-detect

        NaN: fast method to fix NaN before JSON.parse
            * default "ele":NaN is converted to "ele":NAN_MARKER
            * others NaN are converted to null (that's OK because JSON never support NaN)
            * available only for axios-like response.data: json()/text() will fail, use quickNaNfix() !

    Options:

        default { redirect: 'manual' } block redirect + do logout
        use { redirect: 'error' } to block redirects + block logout
        use { redirect: 'follow' } to allow redirects + block logout

        any other options {} are passed to fetch() - { method: 'POST' } as example

    Errors:

        axios-style usage "catch {} try {}" is disabled by default, but:

        option { throwErrors: true } will throw on: catch-error, http-error, redirect
        option { dataOnErrors: true } will set response.data = body (text) on: http-error

    Cache:

        option { apiCache: true } will cache successful responses by key: md5(url+options+body)
        option { apiCacheExpirySeconds: 300 } will drop the cached response after 300 seconds without a cache hit (default 300)
        option { apiCacheKeepLastNumber: 10 } will keep only the last 10 cached responses of apiCacheKeepLastKey (default 10)
        option { apiCacheKeepLastKey: 'key' } will group cached responses for apiCacheKeepLastNumber (default url without params)
        option { abortOnCacheHit: true } will abort the pending request of abortControllerKey on a cache hit

    Return:

        TODO: write doc about returns for each case (catch-error, http-error, redirect, ok)
*/

const abortControllers = Object.create(null);

export async function apiGet(url, options = null) {
    seleniumUpdateActivity(); // update activity timestamp (before and after apiGet)

    // parse axios single-parameter call ({ url, ... })
    // it might be url, get/post, data and other options
    // fetch { url }, then shift url (as options) to options
    if (options === null && typeof url === 'object' && url?.url) {
        // swap
        options = url;

        // fetch url
        url = options.url;
        delete options.url;
    }

    // parse axios { data }
    // assume as post-data
    if (options?.data) {
        // fetch data
        const data = options.data;
        delete options.data;

        if (data) {
            return apiPost(url, data, options); // if data found, make post request
        }
    }

    // parse query string from options.params (axios)
    if (options?.params) {
        Object.keys(options.params).forEach((k) => {
            if (options.params[k] === undefined) {
                delete options.params[k];
            }
        });
    }
    const qs = '?' + new URLSearchParams(options?.params || {}).toString();
    const fullURL = url + (qs === '?' ? '' : qs);
    const cacheKey = options?.apiCache ? await generateCacheKey(fullURL, options) : null;

    if (cacheKey) {
        deleteExpiredCached();
    }

    if (cacheKey && cacheResponses[cacheKey]) {
        // console.debug('cache-hit', url, cacheKey);
        refreshCacheExpiry(cacheKey, options.apiCacheExpirySeconds);
        if (options?.abortOnCacheHit) {
            abortApiRequest(options.abortControllerKey); // a cached answer still replaces the request in flight
        }
        return cacheResponses[cacheKey]; // TODO think about cloneDeep() here
    }

    let controller;

    let response = null;
    const abortKey = options?.abortControllerKey ?? cacheKey;
    try {
        const fullOptions = { redirect: 'manual', ...options };
        if (abortKey && !options?.signal) {
            abortControllers[abortKey]?.abort();
            controller = new AbortController();
            abortControllers[abortKey] = controller;
            fullOptions.signal = controller.signal;

            response = await fetch(fullURL, fullOptions);

            if (controller && abortControllers[abortKey] === controller) {
                delete abortControllers[abortKey];
            }
        } else {
            response = await fetch(fullURL, fullOptions);
        }
    } catch (e) {
        if (abortKey && controller && abortControllers[abortKey] === controller) {
            delete abortControllers[abortKey];
        }
        const isAbort =
            options?.signal?.aborted ||
            e?.name === 'AbortError' ||
            (e?.message && String(e.message).includes('aborted'));
        if (isAbort) {
            return { ok: false, aborted: true, text: () => null, json: () => null, blob: () => null, data: null };
        }
        // got general error (have no response)
        console.debug('fetch-catch-error', url, e);
        const ret = { ok: false, text: () => null, json: () => null, blob: () => null, data: null };
        if (options?.throwErrors) {
            const error = new Error('fetch-catch-error');
            error.response = ret;
            throw error;
        } else {
            return ret;
        }
    }

    // got blocked redirect
    if (response.type === 'opaqueredirect') {
        if (process.env.REACT_APP_SKIP_LOGIN !== 'yes') {
            globalNavigate(LOGIN_LOGOUT_URL);
        }
        console.error('fetch-redirect-stop', url);
        const ret = Object.assign(response, { text: () => null, json: () => null, blob: () => null, data: null });
        if (options?.throwErrors) {
            const error = new Error('fetch-redirect-stop');
            error.response = ret;
            throw error;
        } else {
            return ret;
        }
    }

    // got http-error
    if (!response.ok) {
        // console.debug('fetch-http-error', url);
        const data = options?.dataOnErrors ? await response.clone().text() : null; // axios-style: body as data
        const ret = Object.assign(response, { data }); // keep original text/json/blob
        if (options?.throwErrors) {
            const error = new Error('fetch-http-error');
            error.response = ret;
            throw error;
        } else {
            return ret;
        }
    }

    let data = null;

    const contentType = response?.headers?.get('Content-Type')?.toString() || 'application/octet-stream'; // default

    // emulate axios-style response headers (fill as object)
    response.headers.forEach((val, key) => (response.headers[key] = val));

    // auto-parse JSON => data, for particular Content-Type
    // examples: text/plain text/plain;charset=UTF-8 application/json
    if (contentType.match(/text|json/i)) {
        try {
            // pure json
            data = await response.clone().json();
            // console.debug('fetch-json-ok', url);
        } catch (e) {
            // try NaN fix (fast method, with 2 regexp, without callback)
            try {
                const bad = await response.clone().text();
                data = JSON.parse(quickNaNfix(bad));
                // console.debug('fetch-json-fix', url);
            } catch {
                // text, finally
                data = await response.clone().text();
                // console.debug('fetch-json-text', url, e);
            }
        }
    } else {
        // blob() or text()
        if (
            options?.responseType === 'blob' ||
            options?.responseType === 'arraybuffer' // arraybuffer data tested on download-backup
        ) {
            data = await response.clone().blob();
            // console.debug('fetch-blob-data', url, contentType);
        } else {
            // finally, get text by default
            data = await response.clone().text();
            // console.debug('fetch-text-string', url, contentType);
        }
    }

    if (cacheKey) {
        // console.debug('cache-store', cacheKey);
        const cached = Object.assign(response, {
            data, // axios
            blob: async () => await response.clone().blob(), // resolved
            json: async () => await response.clone().json(), // resolved
            text: async () => await response.clone().text(), // resolved
        });
        cacheResponses[cacheKey] = cached;
        refreshCacheExpiry(cacheKey, options.apiCacheExpirySeconds);
        keepLastCached(
            options.apiCacheKeepLastKey ?? url.split('?')[0],
            cacheKey,
            options.apiCacheKeepLastNumber ?? DEFAULT_CACHE_KEEP_LAST_NUMBER
        );
    }

    seleniumUpdateActivity();

    return Object.assign(response, {
        data, // data is for axios lovers :)
        blob: response.blob, // original
        json: response.json, // original
        text: response.text, // original
    });
}

export function abortApiRequest(abortKey) {
    if (!abortKey) {
        return;
    }
    const controller = abortControllers[abortKey];
    if (controller) {
        controller.abort();
        delete abortControllers[abortKey];
    }
}

export function clearApiCache(keepLastKey) {
    deleteCached(cacheKeepLastKeys[keepLastKey] ?? []);
    delete cacheKeepLastKeys[keepLastKey];
}

/*
    axios post() wrapper

    Support: data autodetect = text | FormData | Blob | json
*/

export async function apiPost(url, data = '', options = null) {
    let body = '';
    let type = null;

    if (typeof data === 'string') {
        // plain string
        body = data;
        type = 'text/plain';
    } else if (isFormData(data)) {
        // FormData, keep type=null
        body = data; // type is formed by fetch()
    } else if (data instanceof Blob) {
        // binary data like compressed gzip
        body = data;
        type = data.type || 'application/octet-stream';
    } else {
        // finally, try to convert from json
        if (typeof data === 'object') {
            let converted = '';
            try {
                converted = JSON.stringify(data);
            } catch (e) {
                console.error('apiPost', e);
            }
            if (converted.length > 0) {
                body = converted;
                type = 'application/json';
            } else {
                // defaults used (empty body, empty type)
                console.error('post-unknown-data', url, typeof data, data);
            }
        }
    }
    // console.debug('post-data', url, type, typeof data, data);

    // parse headers from options
    // auto-detected Content-Type from data.type is used as default
    // explicit options.headers['Content-Type'] takes precedence if set
    const contentType = type ? { 'Content-Type': type } : {};
    const headers = { ...contentType, ...options?.headers };
    const fullOptions = { ...options, method: 'POST', headers, body };

    // console.debug('fetch-post', url, fullOptions);
    return apiGet(url, fullOptions);
}

function isFormData(data) {
    var search = '[object FormData]';

    return (
        data &&
        ((typeof FormData === 'function' && data instanceof FormData) ||
            toString.call(data) === search ||
            (toString.call(data.toString) === '[object Function]' && data.toString() === search))
    );
}

const DEFAULT_CACHE_EXPIRY_SECONDS = 300;
const DEFAULT_CACHE_KEEP_LAST_NUMBER = 10;

const cacheResponses = Object.create(null);
const cacheExpiryTimestamps = Object.create(null);
const cacheKeepLastKeys = Object.create(null);

function refreshCacheExpiry(cacheKey, expirySeconds) {
    cacheExpiryTimestamps[cacheKey] = Date.now() + (expirySeconds ?? DEFAULT_CACHE_EXPIRY_SECONDS) * 1000;
}

function deleteCached(keys) {
    keys.forEach((key) => {
        delete cacheResponses[key];
        delete cacheExpiryTimestamps[key];
    });
}

function deleteExpiredCached() {
    const now = Date.now();
    const expiredKeys = Object.keys(cacheExpiryTimestamps).filter((key) => cacheExpiryTimestamps[key] <= now);
    if (expiredKeys.length === 0) {
        return;
    }

    deleteCached(expiredKeys);
    Object.keys(cacheKeepLastKeys).forEach((keepLastKey) => {
        const keys = cacheKeepLastKeys[keepLastKey].filter((key) => cacheResponses[key]);
        if (keys.length > 0) {
            cacheKeepLastKeys[keepLastKey] = keys;
        } else {
            delete cacheKeepLastKeys[keepLastKey];
        }
    });
}

function keepLastCached(keepLastKey, cacheKey, keepLastNumber) {
    const keys = [...(cacheKeepLastKeys[keepLastKey] ?? []).filter((key) => key !== cacheKey), cacheKey];
    deleteCached(keys.splice(0, keys.length - keepLastNumber));
    cacheKeepLastKeys[keepLastKey] = keys;
}

// use native digest
export async function digest(string) {
    let hash = null;
    try {
        const data = string instanceof ArrayBuffer ? new Uint8Array(string) : new TextEncoder().encode(string);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer)); // convert buffer to byte array
        hash = hashArray.map((b) => b.toString(16).padStart(2, '0')).join(''); // convert bytes to hex string
    } catch {
        hash = md5(string);
    }
    return hash;
}

// hash deeply through FormData and File objects
async function generateCacheKey(url, options = null) {
    const opts = options ? await digest(JSON.stringify({ ...options, signal: null })) : '';

    let form = '';
    const body = options?.body;

    if (body instanceof Blob) {
        form = await digest(await body.arrayBuffer());
    } else if (body && isFormData(body)) {
        for (const [k, v] of body.entries()) {
            form = await digest(form + k);
            if (v.toString() === '[object File]') {
                form = await digest(form + v.name + v.size);
                form = await digest(form + (await v.text()));
            } else {
                form = await digest(form + JSON.stringify(v));
            }
        }
    }

    return await digest(url + opts + form);
}
