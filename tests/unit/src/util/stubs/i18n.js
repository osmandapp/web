// i18n itself pulls the whole translation setup: tests only need the key.
const i18n = {
    language: 'en',
    changeLanguage: jest.fn(),
    t: (key) => key,
    exists: () => true,
};

module.exports = { __esModule: true, default: i18n, ...i18n };
