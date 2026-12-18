import { useContext, useEffect, useState } from 'react';
import AppContext from '../../context/AppContext';
import LoginContext from '../../context/LoginContext';
import { loadUserPalette } from '../../manager/ColorPaletteManager';

export default function useUserPalette() {
    const ctx = useContext(AppContext);
    const { isProAccount } = useContext(LoginContext);

    const [colors, setColors] = useState([]); // [{ id, value, lastUsed }] — id is the stable palette index

    useEffect(() => {
        loadUserPalette(isProAccount(), ctx.setNotification).then(setColors);
    }, []);

    return [colors, setColors];
}
