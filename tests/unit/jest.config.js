'use strict';

const path = require('node:path');

const MAP_DIR = path.resolve(__dirname, '../../map');
const STUBS = '<rootDir>/src/util/stubs';

// west of UTC a date without a time falls on the previous day; a test can't switch the zone, the workers inherit it
process.env.TZ = 'America/New_York';

// tests import the app sources directly from ../../map/src (alias @map), so they are transformed too.
// moduleNameMapper is matched against the import string as it is written, so patterns are suffix-based;
// stubs come before the @map alias - the first match wins.
module.exports = {
    rootDir: __dirname,
    roots: ['<rootDir>/src'],
    testEnvironment: 'jsdom',
    modulePaths: [path.join(MAP_DIR, 'node_modules')],
    testMatch: ['<rootDir>/src/tests/**/*.test.js'],
    setupFiles: ['<rootDir>/src/util/setup.js'],
    clearMocks: true,
    // REPORTER=junit writes test-results/results.xml for the jenkins junit plugin, as the selenium job does
    reporters:
        process.env.REPORTER === 'junit'
            ? ['default', ['jest-junit', { outputDirectory: 'test-results', outputName: 'results.xml' }]]
            : ['default'],
    restoreMocks: true,
    transform: {
        '^.+\\.[mc]?jsx?$': ['babel-jest', { configFile: path.resolve(__dirname, 'babel.config.js') }],
    },
    transformIgnorePatterns: [
        '/node_modules/(?!(lodash-es|@tiptap|prosemirror-.*|orderedmap|w3c-keyname|rope-sequence|crelt|linkifyjs)/)',
    ],
    moduleNameMapper: {
        // static assets
        '\\.(css|less|sass|scss)$': `${STUBS}/style.js`,
        '\\.(svg|png|jpe?g|gif|webp|avif|ico|bmp|woff2?|eot|ttf|otf|mp3|mp4|wav)$': `${STUBS}/file.js`,
        // the caching and aborting of the http layer is plain logic - the only import that reaches the real module
        '^@httpapi$': path.join(MAP_DIR, 'src/util/HttpApi.js'),
        // the real http layer redirects through the router of App, no unit test renders the app
        '/App$': `${STUBS}/empty.js`,
        // no unit test is allowed to reach the network
        HttpApi$: `${STUBS}/httpApi.js`,
        // AppContext pulls in the whole app - only the track-type helpers and a context for AppContext.Provider are needed
        'context/AppContext$': `${STUBS}/appContext.js`,
        // modules pulling map layers / routing / i18n - not exercised by unit tests
        // leaflet itself works in jsdom, the map layers around it do not
        '^leaflet$': path.join(MAP_DIR, 'node_modules/leaflet/dist/leaflet-src.js'),
        // react-leaflet is ESM and only used by the layer components, the marker selection helpers need plain leaflet
        '^react-leaflet$': `${STUBS}/reactLeaflet.js`,
        // the map layers read the route and load leaflet plugins that jsdom does not need
        '^react-router-dom$': `${STUBS}/reactRouterDom.js`,
        '^leaflet-spin$': `${STUBS}/empty.js`,
        '^leaflet\\.markercluster$': `${STUBS}/empty.js`,
        // sorting is plain logic that createTrackGroups depends on, keep it real
        'menu/actions/SortActions$': path.join(MAP_DIR, 'src/menu/actions/SortActions.jsx'),
        // the visible-tracks cache is plain localStorage logic used by the managers
        'visibletracks/VisibleTracks$': path.join(MAP_DIR, 'src/menu/visibletracks/VisibleTracks.jsx'),
        // poi tag names and formatting are plain logic shared by the poi menus
        'wpt/WptTagsProvider$': path.join(MAP_DIR, 'src/infoblock/components/wpt/WptTagsProvider.js'),
        // the undo history of the editor is a plain reducer hook
        'infoblock/useUndoRedo$': path.join(MAP_DIR, 'src/infoblock/useUndoRedo.js'),
        // the row of a search result and the query it builds are plain logic
        'search/SearchResults$': path.join(MAP_DIR, 'src/menu/search/search/SearchResults.jsx'),
        'search/SearchResultItem$': path.join(MAP_DIR, 'src/menu/search/search/SearchResultItem.jsx'),
        // plain constants shared by the managers
        'menu/share/shareConstants$': path.join(MAP_DIR, 'src/menu/share/shareConstants.js'),
        // unit conversion is plain math used by the poi tags
        'units/UnitsConverter$': path.join(MAP_DIR, 'src/menu/settings/units/UnitsConverter.js'),
        // the router profiles and their params are plain logic over the loaded providers
        'geoRouter/geoRouter$': path.join(MAP_DIR, 'src/store/geoRouter/geoRouter.js'),
        // icons and marker shapes are plain svg logic
        'markers/MarkerOptions$': path.join(MAP_DIR, 'src/map/markers/MarkerOptions.js'),
        // marker clustering is plain geometry over the places, no map is involved
        'map/util/Clusterizer$': path.join(MAP_DIR, 'src/map/util/Clusterizer.js'),
        // panes and pointer events of leaflet layers are plain dom logic
        'map/util/LayerUtils$': path.join(MAP_DIR, 'src/map/util/LayerUtils.js'),
        // only direct test imports load these layers; other suites keep their UI stubs
        '^@map/map/layers/MapStateLayer$': path.join(MAP_DIR, 'src/map/layers/MapStateLayer.js'),
        '^@map/map/layers/ChangeLocationLayer$': path.join(MAP_DIR, 'src/map/layers/ChangeLocationLayer.js'),
        '^@map/map/layers/PoiLayer$': path.join(MAP_DIR, 'src/map/layers/PoiLayer.js'),
        '^@map/map/layers/HeightmapLayer$': path.join(MAP_DIR, 'src/map/layers/HeightmapLayer.js'),
        '^@map/map/layers/FavoriteLayer$': path.join(MAP_DIR, 'src/map/layers/FavoriteLayer.js'),
        '^@map/map/util/MarkerSelectionService$': path.join(MAP_DIR, 'src/map/util/MarkerSelectionService.js'),
        // the points the Points tab lists for the open track; only its direct test import loads it
        '^@map/infoblock/components/tabs/WaypointsTab$': path.join(
            MAP_DIR,
            'src/infoblock/components/tabs/WaypointsTab.jsx'
        ),
        // the favorites import reads the picked files and saves their groups; only its direct test import loads it
        '^@map/frame/util/FavoriteGroupUploader$': path.join(MAP_DIR, 'src/frame/util/FavoriteGroupUploader.jsx'),
        // the link the Share menu shows follows the share info; only its direct test import loads the menu
        '^@map/menu/share/ShareFileMenu$': path.join(MAP_DIR, 'src/menu/share/ShareFileMenu.jsx'),
        // the rows of the user lists need IntersectionObserver, jsdom does not have it
        '^\\./access/\\w+AccessList$': `${STUBS}/empty.js`,
        'btns/BlueBtn$': path.join(MAP_DIR, 'src/frame/components/btns/BlueBtn.jsx'),
        // which segments a profile change routes again is plain logic over the polylines of the track
        '/TrackLayerProvider$': path.join(MAP_DIR, 'src/map/util/TrackLayerProvider.js'),
        // a dragged point and a point dropped from the line change the points and the polylines of the track
        '/creator/Editable(Marker|Polyline)$': path.join(MAP_DIR, 'src/map/util/creator/Editable$1.js'),
        // what the track editor does with a new point is plain logic over the points, its layers stay stubbed
        '^@map/map/util/creator/LocalTrackHelper$': path.join(MAP_DIR, 'src/map/util/creator/LocalTrackHelper.js'),
        // the editor redraws the edited track with its waypoints
        '^@map/map/util/creator/LocalTrackLayerHelper$': path.join(
            MAP_DIR,
            'src/map/util/creator/LocalTrackLayerHelper.js'
        ),
        '^\\./LocalTrackLayerHelper$': `${STUBS}/empty.js`,
        // the initial map view is plain url logic over leaflet, no map is involved
        'map/util/initialMapView$': path.join(MAP_DIR, 'src/map/util/initialMapView.js'),
        // the route points of the url are checked by the coordinate parser of the navigation menu
        'analyzer/util/PointsManager$': path.join(MAP_DIR, 'src/menu/analyzer/util/PointsManager.js'),
        // the url hash format is plain logic over leaflet-hash, no map is involved
        'map/util/mapHash$': path.join(MAP_DIR, 'src/map/util/mapHash.js'),
        // which vector tile feature a click opens is plain logic over the rendered features
        'map/util/MvtObjectSelection$': path.join(MAP_DIR, 'src/map/util/MvtObjectSelection.js'),
        // map layers and the tooltip helper reach react-leaflet, the clustering geometry does not
        '/MapManager$': `${STUBS}/empty.js`,
        'layers/(FavoriteLayer|ExploreLayer)$': `${STUBS}/empty.js`,
        // rebuilding the favorite groups after a change is plain logic over the server response
        'favorite/FavoriteHelper$': path.join(MAP_DIR, 'src/infoblock/components/favorite/FavoriteHelper.js'),
        'favorite/FavoriteGroupTree$': path.join(MAP_DIR, 'src/infoblock/components/favorite/FavoriteGroupTree.js'),
        // the description html helpers are plain logic over the tiptap schema, no editor is rendered
        'editor/htmlUtils$': path.join(MAP_DIR, 'src/frame/components/editor/htmlUtils.js'),
        // UI layers - unit tests cover managers, not components
        '/(menu|frame|infoblock|dialogs)/': `${STUBS}/empty.js`,
        '/map/(layers|util|markers)/': `${STUBS}/empty.js`,
        '/GpxGraph$': `${STUBS}/empty.js`,
        FavoritesManager$: path.join(MAP_DIR, 'src/manager/FavoritesManager.js'),
        'geoRouter(\\.js)?$': `${STUBS}/empty.js`,
        // the app i18n module boots the whole translation setup, i18next itself stays real
        '/i18n$': `${STUBS}/i18n.js`,
        // app sources
        '^@map/(.*)$': path.join(MAP_DIR, 'src/$1'),
    },
};
