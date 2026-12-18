import React, { useContext } from 'react';
import { useBlocker } from 'react-router-dom';
import AppContext from '../context/AppContext';
import ExitWithoutSavingDialog from './favorites/ExitWithoutSavingDialog';
import { hasUnsavedChanges } from '../util/hooks/useExitGuard';

export default function ExitGuardDialog() {
    const ctx = useContext(AppContext);

    const blocker = useBlocker(
        ({ currentLocation, nextLocation }) =>
            hasUnsavedChanges(ctx) && currentLocation.pathname !== nextLocation.pathname
    );

    function keepEditing() {
        if (ctx.pendingExitAction) {
            ctx.setPendingExitAction(null);
        } else {
            blocker.reset();
        }
    }

    function exit() {
        const guard = ctx.exitGuardRef.current;
        ctx.exitGuardRef.current = null;
        const pending = ctx.pendingExitAction;
        if (!pending) {
            guard?.close();
            blocker.proceed();
            return;
        }
        ctx.setPendingExitAction(null);
        if (pending.replacesEditor) {
            guard?.discard();
        } else {
            guard?.close();
        }
        pending.action();
    }

    if (!ctx.pendingExitAction && blocker.state !== 'blocked') {
        return null;
    }

    return <ExitWithoutSavingDialog open={true} onKeepEditing={keepEditing} onExit={exit} />;
}
