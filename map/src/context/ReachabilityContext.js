import React, { useState } from 'react';
import { DEFAULT_REACHABILITY_SETTINGS } from '../map/util/Reachability';

const ReachabilityContext = React.createContext();

export const ReachabilityContextProvider = ({ children }) => {
    const [openReachability, setOpenReachability] = useState(false);
    const [reachabilityPoint, setReachabilityPoint] = useState(null);
    const [reachabilitySettings, setReachabilitySettings] = useState(DEFAULT_REACHABILITY_SETTINGS);
    const [reachabilityField, setReachabilityField] = useState(null);

    return (
        <ReachabilityContext.Provider
            value={{
                openReachability,
                setOpenReachability,
                reachabilityPoint,
                setReachabilityPoint,
                reachabilitySettings,
                setReachabilitySettings,
                reachabilityField,
                setReachabilityField,
            }}
        >
            {children}
        </ReachabilityContext.Provider>
    );
};

export default ReachabilityContext;
