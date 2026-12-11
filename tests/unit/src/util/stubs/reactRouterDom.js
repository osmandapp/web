// the map layers read the route outside a router
module.exports = {
    __esModule: true,
    ...jest.requireActual('react-router-dom'),
    useLocation: () => ({ pathname: '/map' }),
};
