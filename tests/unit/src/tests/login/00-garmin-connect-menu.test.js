import { act, createElement } from 'react';
import { useLocation } from 'react-router-dom';
import AppContext from '@map/context/AppContext';
import LoginContext from '@map/context/LoginContext';
import GarminConnectMenu from '@map/login/garmin/GarminConnectMenu';
import { apiGet, apiPost } from '@map/util/HttpApi';
import { mountRoot } from '../../util/reactRoot';

// the menu reads the state the router keeps; nothing here navigates
jest.mock('react-router-dom', () => ({
    __esModule: true,
    useLocation: jest.fn(),
    useNavigate: () => jest.fn(),
}));

// the two screens are built from the shared menu components, which unit tests stub: a marker each is enough here
jest.mock('@map/login/garmin/GarminConnectedView', () => ({
    __esModule: true,
    default: ({ onDisconnectClick }) =>
        jest.requireActual('react').createElement('button', { id: 'connected', onClick: onDisconnectClick }),
}));
jest.mock('@map/login/garmin/GarminNotConnectedView', () => ({
    __esModule: true,
    default: () => jest.requireActual('react').createElement('div', { id: 'not-connected' }),
}));

const LINKED = { linked: true, syncTimeMs: 1, selectedTypes: ['RUNNING'], typesVersion: 1 };

const screen = () => document.querySelector('#connected, #not-connected')?.id;
const confirmDisconnect = () =>
    [...document.querySelectorAll('[role="dialog"] button')].find((button) =>
        button.textContent.includes('shared_string_disconnect')
    );

// what the server answers to /mapapi/garmin/status; the list of activity types is not a part of these tests
function serveStatus(status) {
    apiGet.mockImplementation((url) =>
        Promise.resolve(url.endsWith('/garmin/status') ? { ok: true, data: status } : { ok: true, data: [] })
    );
}

describe('the Garmin Connect menu', () => {
    let view;
    let setNotification;

    // state is what the Connected apps item passed on the click; the router keeps it over a page reload
    const open = (state) => {
        useLocation.mockReturnValue({ pathname: '/map/account/garmin/', hash: '', state });

        return act(async () =>
            view.root.render(
                createElement(
                    AppContext.Provider,
                    { value: { setNotification } },
                    createElement(
                        LoginContext.Provider,
                        { value: { loginUser: 'user' } },
                        createElement(GarminConnectMenu)
                    )
                )
            )
        );
    };

    const disconnect = async () => {
        act(() => document.getElementById('connected').click());
        await act(async () => confirmDisconnect().click());
    };

    beforeEach(() => {
        view = mountRoot();
        setNotification = jest.fn();
    });

    afterEach(() => view.unmount());

    test('a menu opened with the state of a linked account asks the server and shows it is not linked', async () => {
        serveStatus({ linked: false });

        await open({ linked: true, syncTimeMs: 1, selectedTypes: ['RUNNING'] });

        expect(apiGet).toHaveBeenCalledWith(expect.stringContaining('/mapapi/garmin/status'));
        expect(screen()).toBe('not-connected');
    });

    test('a failed disconnect shows an error and the menu stays connected', async () => {
        serveStatus(LINKED);
        apiPost.mockResolvedValue({ ok: false });
        await open(null);
        expect(screen()).toBe('connected');

        await disconnect();

        expect(apiPost).toHaveBeenCalledWith(
            expect.stringContaining('/mapapi/garmin/disconnect'),
            '',
            expect.anything()
        );
        expect(setNotification).toHaveBeenCalledWith({ text: 'web:garmin_disconnect_error', severity: 'error' });
        expect(screen()).toBe('connected');
    });

    test('a successful disconnect shows no error and the Connect screen', async () => {
        serveStatus(LINKED);
        apiPost.mockResolvedValue({ ok: true });
        await open(null);

        serveStatus({ linked: false });
        await disconnect();

        expect(setNotification).not.toHaveBeenCalled();
        expect(screen()).toBe('not-connected');
    });
});
