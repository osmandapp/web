import React, { useState } from 'react';

const MvtContext = React.createContext();

export const MvtContextProvider = ({ children }) => {
    const [mvtTileStats, setMvtTileStats] = useState(null);
    const [mvtTilesPendingPercent, setMvtTilesPendingPercent] = useState(null);
    const [mvtTweaks, setMvtTweaks] = useState({
        fractionalZoom: !process.env.REACT_APP_USE_LOCAL_API,
        dataZoomShiftOverrides: {},
        styleDetailShift: 0,
        minZoomIdFilter: '',
    });
    const [mvtStyleUpdating, setMvtStyleUpdating] = useState(false);

    return (
        <MvtContext.Provider
            value={{
                mvtTileStats,
                setMvtTileStats,
                mvtTilesPendingPercent,
                setMvtTilesPendingPercent,
                mvtTweaks,
                setMvtTweaks,
                mvtStyleUpdating,
                setMvtStyleUpdating,
            }}
        >
            {children}
        </MvtContext.Provider>
    );
};

export default MvtContext;
