# Unit Tests Structure

## Directory Structure

```
src/tests/
├── graph/          # map/src/graph/*
├── tracks/         # map/src/manager/track/*
└── util/           # map/src/util/*
```

Categories mirror the app layout: a test for `map/src/<area>/…` goes to `src/tests/<area>/`. Add a new category by creating a directory under `src/tests/` — no config change is needed.

## File Naming

`NN-short-name.test.js`, numbered inside the category (`00-`, `01-`, …), same convention as the
selenium tests. The number is what `yarn test 01` matches.

## Shared Code (`src/util/`)

| Path | Purpose |
|---|---|
| `fixtures/` | builders for test data: tracks, waypoint groups, app context, cloud file entries |
| `stubs/` | module stubs wired through `moduleNameMapper` in `jest.config.js` |
| `requests.js` | finds the request the app has sent to a given endpoint |
| `infoFile.js` | reads the `.info` payload the app uploaded (FormData → gunzip → JSON) |
| `login.js` | renders inside the real `LoginContextProvider` with a Pro session; holds `get-account-info` to switch accounts |
| `map.js` | an 800×600 Leaflet map that `useMap()` returns; renders a component inside `AppContext` and `MapContext` providers; holds the animation frames of a zoom (`holdMapAnimation`, `nextFrame`, `finishFrames`) and sends wheel events |
| `reactRoot.js` | a React root in the document with `act()` enabled until `unmount()`; used by `login.js` and `map.js` |
| `setup.js` | jsdom polyfills (`TextEncoder`, `createSVGRect`) and `REACT_APP_*` env |

## Stubs

`jest.config.js` maps modules to stubs by the import string, so a test file needs no `jest.mock`:

| Pattern | Stub | Why |
|---|---|---|
| `HttpApi$` | `stubs/httpApi.js` | no unit test may reach the network; `apiPost` is a `jest.fn()` |
| `LocalTrackStorage$` | `stubs/localTrackStorage.js` | IndexedDB is not available in jsdom |
| `context/AppContext$` | `stubs/appContext.js` | the real one pulls in the whole app; only track-type helpers and a context for `AppContext.Provider` are needed |
| `menu/`, `frame/`, `infoblock/`, `dialogs/`, `map/layers/`… | `stubs/empty.js` | UI layers are not covered by unit tests |
| `^react-leaflet$` | `stubs/reactLeaflet.js` | ESM; its own file, so a `jest.mock('react-leaflet')` in a suite does not replace `stubs/empty.js` |
| `^react-router-dom$` | `stubs/reactRouterDom.js` | the map layers read the route outside a router |
| `^leaflet-spin$`, `^leaflet\.markercluster$` | `stubs/empty.js` | plugins of the poi layer that jsdom does not need |
| `*.css`, `*.svg`, … | `stubs/style.js`, `stubs/file.js` | static assets |

`stubs/empty.js` is a proxy: any named export of a stubbed module is a `jest.fn()`.

If a new test fails with `Unexpected token` or drags in map layers, add the module to
`moduleNameMapper` — patterns are matched against the import string as written, so they are
suffix-based (`FavoritesManager$`, not the full path).

## Running

Both packages must be installed: `map` provides the app dependencies (the tests import `map/src`
directly), `tests/unit` provides jest.

```bash
yarn test                # all
yarn test tracks         # category
yarn test 01             # by number
yarn test --listTests    # list
```
