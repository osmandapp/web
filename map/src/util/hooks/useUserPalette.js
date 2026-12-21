import { useContext, useEffect } from 'react';
import AppContext from '../../context/AppContext';
import LoginContext from '../../context/LoginContext';
import { loadUserPalette } from '../../manager/ColorPaletteManager';

export default function useUserPalette({ reload = false } = {}) {
    const ctx = useContext(AppContext);
    const ltx = useContext(LoginContext);

    const isPro = ltx.isProAccount();
    const owner = `${ltx.loginUser}:${isPro}`;
    const loaded = ctx.userPalette?.owner === owner;

    useEffect(() => {
        if (reload || !loaded) {
            loadUserPalette(isPro, ctx.setNotification).then((colors) => {
                if (colors) {
                    ctx.setUserPalette({ owner, colors });
                }
            });
        }
    }, [owner]);

    // [{ id, value, lastUsed }] — id is the stable palette index
    const colors = loaded ? ctx.userPalette.colors : [];

    return [colors, (updated) => ctx.setUserPalette({ owner, colors: updated })];
}
