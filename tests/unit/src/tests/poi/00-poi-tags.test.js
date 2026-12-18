import WptTagsProvider, {
    cleanShortDescriptions,
    getOsmIdFromOsmUrl,
    getShortDescriptionKey,
    getShortDescriptionLang,
    getShortDescriptions,
    isShortDescriptionTag,
    OPENING_HOURS,
    openWikipediaContent,
    WIKIPEDIA,
} from '@map/infoblock/components/wpt/WptTagsProvider';
import { apiGet, apiPost } from '@map/util/HttpApi';
import enTranslation from '@map/resources/translations/en/translation.json';
import i18next from 'i18next';
import { findRequest } from '../../util/requests';

describe('openWikipediaContent', () => {
    function openArticle(url) {
        apiGet.mockResolvedValue({ data: '<div>article</div>' });
        openWikipediaContent({ key: WIKIPEDIA, value: url }, jest.fn());
    }

    test('the language and the title are taken from the article link', async () => {
        openArticle('https://de.wikipedia.org/wiki/M%C3%BCnchen');
        await Promise.resolve();

        expect(findRequest(apiGet, '/search/get-wiki-content').options.params).toEqual({
            lang: 'de',
            title: 'München',
        });
    });

    test('a language code with a dash is a language too', async () => {
        openArticle('https://be-tarask.wikipedia.org/wiki/Mensk');
        await Promise.resolve();

        expect(findRequest(apiGet, '/search/get-wiki-content').options.params.lang).toBe('be-tarask');
    });

    test('the article of a tag of the recommended format is opened by its link', async () => {
        apiGet.mockResolvedValue({ data: '<div>article</div>' });
        const { res } = await WptTagsProvider.getWptTags(
            { options: { wikipedia: 'de:München' } },
            { isPoi: true },
            {
                poiIconCache: {},
                setPoiIconCache: jest.fn(),
                unitsSettings: { len: 'si_km_m' },
            }
        );
        apiGet.mockClear();

        openWikipediaContent(
            res.find((tag) => tag.key === WIKIPEDIA),
            jest.fn()
        );
        await Promise.resolve();

        expect(findRequest(apiGet, '/search/get-wiki-content').options.params).toEqual({
            lang: 'de',
            title: 'München',
        });
    });

    test('a link that is not an article is not requested', async () => {
        openArticle('https://example.com/Munich');
        await Promise.resolve();

        expect(apiGet).not.toHaveBeenCalled();
    });
});

describe('getWptTags: the tags of a poi', () => {
    const CTX = { poiIconCache: {}, setPoiIconCache: jest.fn(), unitsSettings: { len: 'si_km_m' } };

    beforeAll(async () => {
        await i18next.init({ lng: 'en', resources: { en: { translation: enTranslation } } });
    });

    beforeEach(() => {
        apiGet.mockResolvedValue({ data: '' });
        // icons are loaded with a plain fetch, no unit test is allowed to reach the network
        global.fetch = jest.fn().mockResolvedValue({ ok: true, text: async () => '<svg width="24"/>' });
    });

    async function tagsOf(options) {
        const { res } = await WptTagsProvider.getWptTags({ options }, { isPoi: true }, CTX);

        return Object.fromEntries(res.map((tag) => [tag.key, tag]));
    }

    test('a wikipedia article is a working link, whatever the format of the tag', async () => {
        const recommended = await tagsOf({ wikipedia: 'de:München' });
        const asLink = await tagsOf({ wikipedia: 'https://de.wikipedia.org/wiki/München' });
        const noLanguage = await tagsOf({ wikipedia: 'Munich' });

        expect(recommended.wikipedia.isUrl).toBe(true);
        expect(recommended.wikipedia.url).toBe('https://de.wikipedia.org/wiki/München');
        expect(asLink.wikipedia.url).toBe('https://de.wikipedia.org/wiki/München');
        expect(noLanguage.wikipedia.url).toBe('https://en.wikipedia.org/wiki/Munich');
    });

    test('a social network account is shown as a link to it', async () => {
        const tags = await tagsOf({ facebook: 'bluecafe', instagram: '/blue.cafe/', vk: 'vk.com/bluecafe' });

        expect(tags.facebook.socialMediaUrl).toBe('https://facebook.com/bluecafe');
        expect(tags.facebook.isUrl).toBe(true);
        expect(tags.instagram.socialMediaUrl).toBe('https://instagram.com/blue.cafe');
        // a value with a path is a link, not a user name
        expect(tags.vk.socialMediaUrl).toBe('https://vk.com/bluecafe');
    });

    test('a phone, an email and the name of the poi get their own rows', async () => {
        const tags = await tagsOf({ phone: '+380 44 000', email: 'cafe@example.com', web_poi_name: 'Blue Cafe' });

        expect(tags.phone.isPhoneNumber).toBe(true);
        expect(tags.email.isEmail).toBe(true);
        expect(tags.shared_string_name.value).toBe('Blue Cafe');
    });

    test('the opening hours are shown as the app shows them', async () => {
        // the server sends the rules of the shared parser: "PH,SH,easter" becomes "PH, SH, Easter"
        apiPost.mockResolvedValueOnce({
            data: [{ key: OPENING_HOURS, value: 'Mo-Fr 09:00-18:00; Apr-Oct Sa 10:00-14:00; PH, SH, Easter off' }],
        });
        const tags = await tagsOf({ opening_hours: 'Mo-Fr 09:00-18:00; Apr-Oct Sa 10:00-14:00; PH,SH,easter off' });

        expect(tags[OPENING_HOURS].value).toBe(
            'Mon-Fri 09:00-18:00; Apr-Oct Sat 10:00-14:00; Public holidays, School holidays, Easter closed'
        );
    });

    test('a measure is named once and shown in the units of the user', async () => {
        const tags = await tagsOf({ ele: '1234', distance: '50.2', maxweight: '3.25' });
        const inFeet = await WptTagsProvider.getWptTags(
            { options: { ele: '1234', distance: '50.2' } },
            { isPoi: true },
            { ...CTX, unitsSettings: { len: 'si_mi_feet' } }
        );

        expect(tags.ele.value).toBe('1234 m');
        expect(tags.distance).toMatchObject({ value: '50.2 km', textPrefix: 'distance' });
        expect(tags.maxweight.value).toBe('3.3 metric_ton');
        expect(inFeet.res.find((tag) => tag.key === 'ele').value).toBe('4048.6 foot');
        expect(inFeet.res.find((tag) => tag.key === 'distance').value).toBe('31.2 mile');
    });

    test('a measure that is not a number is left as it is', async () => {
        const tags = await tagsOf({ ele: 'high', distance: '431 km' });

        expect(tags.ele.value).toBe('high');
        expect(tags.distance.value).toBe('431 km');
    });

    test('the tags of the web itself are not shown', async () => {
        const tags = await tagsOf({
            web_poi_iconName: 'cafe',
            osm_tag_alt_name: 'Cafe',
            idObj: 7,
            relatedResultIds: [1, 2],
            phone: '+380 44 000',
        });

        expect(Object.keys(tags)).toEqual(['phone']);
    });

    test('a generic row of the server keeps its local name and its stored value', async () => {
        // the points of test-resources/ui/25226_custom-tags.gpx (OsmAnd-resources) as the server sends them
        const appearance = { icon: 'place_town', background: 'circle', color: '#ff4e4eff' };
        const point = await gpxPointTags(
            { ...appearance, address: 'Floyd Avenue (The Fan) 907, Richmond' },
            {
                'test:country': 'United States',
                'test:state': 'Virginia',
                'test:telephone': '(804) 828-0100',
                'test:postcode': '23284',
                'test:start_date': 'Thursday, June 8, 2023',
            }
        );
        const allTags = await gpxPointTags(appearance, {
            my_note: 'yes',
            'test:status': 'air_conditioning_yes',
            'test:color': 'red',
        });
        const filteredKeys = await gpxPointTags(appearance, {
            'test:route_id': '1234',
            'test:content': 'abc',
            'test:wikipedia': 'en:Richmond, Virginia',
        });

        expect(shownRows(point)).toEqual({
            'test:country': ['country', 'United States', true],
            'test:state': ['state', 'Virginia', true],
            'test:telephone': ['telephone', '(804) 828-0100', true],
            'test:postcode': ['postcode', '23284', true],
            'test:start_date': ['start_date', 'Thursday, June 8, 2023', true],
        });
        expect(point['test:telephone'].isPhoneNumber).toBeFalsy();
        expect(point['test:telephone'].isUrl).toBe(false);
        expect(shownRows(allTags)).toEqual({
            my_note: ['my_note', 'yes', true],
            'test:status': ['status', 'air_conditioning_yes', true],
            'test:color': ['color', 'red', true],
        });
        expect(shownRows(filteredKeys)).toEqual({
            'test:route_id': ['route_id', '1234', true],
            'test:content': ['content', 'abc', true],
            wikipedia: ['wikipedia', 'en:Richmond, Virginia', false],
        });

        apiPost.mockResolvedValueOnce({
            data: [
                { key: 'internet_access:fee', value: 'no' },
                { key: 'brand', value: 'Blau', lang: 'de' },
            ],
        });
        const poi = await tagsOf({ 'internet_access:fee': 'no', 'brand:de': 'Blau' });

        expect(poi['internet_access:fee'].isRawValue).toBeUndefined();
        expect(poi.brand.lang).toBe('de');
        expect(poi.brand.isRawValue).toBeUndefined();

        async function gpxPointTags(osmandFields, customFields) {
            apiPost.mockImplementationOnce(async (url, tags) => ({
                data: Object.keys(customFields)
                    .filter((key) => key in tags)
                    .map((key) => ({ key, value: tags[key], generic: true })),
            }));
            const { res } = await WptTagsProvider.getWptTags(
                { ext: { extensions: { ...osmandFields, ...customFields } } },
                { isWpt: true },
                CTX
            );

            return Object.fromEntries(res.map((tag) => [tag.key, tag]));
        }

        function shownRows(tags) {
            return Object.fromEntries(
                Object.values(tags)
                    .filter((tag) => typeof tag.value === 'string')
                    .map((tag) => [tag.key, [tag.textPrefix, tag.value, Boolean(tag.isRawValue)]])
            );
        }
    });

    test('a group of the server keeps the values of its items', async () => {
        apiPost.mockResolvedValueOnce({
            data: [
                {
                    key: 'collapsable_socket',
                    value: 'osmand_socket_type2_yes;osmand_socket_chademo_yes',
                    labels: ['NAME', 'NAME'],
                    values: ['4 × 22 kW', null],
                },
            ],
        });

        const tags = await tagsOf({ 'socket:type2': '4' });

        expect(tags.collapsable_socket).toMatchObject({ collapsable: true, textPrefix: 'socket' });
        expect(tags.collapsable_socket.values).toEqual(['4 × 22 kW', null]);
    });

    test('a group takes the icon of its category, as in the apps', async () => {
        apiPost.mockResolvedValueOnce({
            data: [
                {
                    key: 'collapsable_socket',
                    value: 'osmand_socket_type2_yes',
                    labels: ['NAME'],
                    icon: 'charging_station',
                },
            ],
        });

        const tags = await tagsOf({ 'socket:type2': '4' });

        expect(global.fetch).toHaveBeenCalledWith('/map/images/poi-icons-svg/mx_charging_station.svg');
        expect(tags.collapsable_socket.icon.props.svg).toBe('<svg width="24"/>');
    });

    test('the tags of a favorite are read from its extensions', async () => {
        const favorite = { ext: { extensions: { amenity_type: 'shop', phone: '+380 44 000' } } };

        const { res, type } = await WptTagsProvider.getWptTags(favorite, { isFav: true }, CTX);

        expect(type).toBe('shop');
        expect(res.find((tag) => tag.key === 'phone').isPhoneNumber).toBe(true);
    });

    test('the id and the type of the poi are read from the tags', async () => {
        const { id, type, subtype } = await WptTagsProvider.getWptTags(
            { options: { web_poi_id: 42, type: 'sustenance', web_poi_subType: 'cafe' } },
            { isPoi: true },
            CTX
        );

        expect({ id, type, subtype }).toEqual({ id: 42, type: 'sustenance', subtype: 'cafe' });
    });
});

test('the osm id of a poi is the last part of its link', () => {
    expect(getOsmIdFromOsmUrl('https://www.openstreetmap.org/node/123')).toBe('123');
    expect(getOsmIdFromOsmUrl(null)).toBeNull();
});

describe('short descriptions of a favorite', () => {
    test('english has no language suffix, other languages have one', () => {
        expect(getShortDescriptionKey('en')).toBe('osm_tag_short_description');
        expect(getShortDescriptionKey('ru')).toBe('osm_tag_short_description:ru');
        expect(getShortDescriptionKey(undefined)).toBe('osm_tag_short_description');
    });

    test('the language is read back from the key', () => {
        expect(getShortDescriptionLang('osm_tag_short_description')).toBe('en');
        expect(getShortDescriptionLang('osm_tag_short_description:ru')).toBe('ru');
        expect(getShortDescriptionLang('osm_tag_short_description:zh-yue')).toBe('zh-yue');
    });

    test('only short description tags are recognized', () => {
        expect(isShortDescriptionTag('osm_tag_short_description')).toBe(true);
        expect(isShortDescriptionTag('osm_tag_short_description:de')).toBe(true);
        expect(isShortDescriptionTag('osm_tag_short_description_extra')).toBe(false);
        expect(isShortDescriptionTag('osm_tag_description')).toBe(false);
        expect(isShortDescriptionTag('short_description')).toBe(false);
    });

    test('only the short descriptions are taken from the extensions', () => {
        const extensions = {
            osm_tag_short_description: 'river',
            'osm_tag_short_description:de': 'Fluss',
            osm_tag_wikidata: 'Q1',
            color: '#ff0000',
        };

        expect(getShortDescriptions(extensions)).toEqual({
            osm_tag_short_description: 'river',
            'osm_tag_short_description:de': 'Fluss',
        });
        expect(getShortDescriptions(undefined)).toEqual({});
    });

    test('wiki descriptions are saved the way explore shows them', () => {
        expect(
            cleanShortDescriptions({
                osm_tag_short_description: 'Berlin Cathedral (German: Berliner Dom, built in 1905) is a church[1].',
                'osm_tag_short_description:uk':
                    '<mapframe latitude="52.5" zoom="12" />Berlin, see https://en.wikipedia.org/wiki/Berlin here',
                'osm_tag_short_description:de': 'Tom & Jerry, depth < 5 m',
                'osm_tag_short_description:fr': '(de = Berlin)[1]',
                'osm_tag_short_description:it': '<p>Berlin</p><p>Germany</p>',
                'osm_tag_short_description:pl': 'Berlin Cathedral (1905)\u00a0— a church',
                'osm_tag_short_description:nl': 'Berlin\u00a0(Germany) is a city',
            })
        ).toEqual({
            osm_tag_short_description: 'Berlin Cathedral is a church.',
            'osm_tag_short_description:uk': 'Berlin, see here',
            'osm_tag_short_description:de': 'Tom & Jerry, depth < 5 m',
            'osm_tag_short_description:it': 'Berlin\nGermany',
            'osm_tag_short_description:pl': 'Berlin Cathedral\u00a0— a church',
            'osm_tag_short_description:nl': 'Berlin is a city',
        });
        expect(cleanShortDescriptions({})).toEqual({});
    });
});
