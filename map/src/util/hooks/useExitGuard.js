import { useContext, useLayoutEffect } from 'react';
import AppContext from '../../context/AppContext';

export function hasUnsavedChanges(ctx) {
    return !!ctx.exitGuardRef.current?.hasChanges;
}

export function guardExit(ctx, action, options) {
    if (!deferUntilExit(ctx, action, options)) {
        action();
    }
}

export function deferObjectOpening(ctx, open) {
    return deferUntilExit(ctx, open, { replacesEditor: true });
}

/**
 * One exit guard for the right panel: the open editor registers here, ExitGuardDialog asks before it is left.
 * `discard` drops the changes when the next action replaces the editor itself; by default it is `close`.
 */
export default function useExitGuard({ hasChanges, close, discard = close }) {
    const ctx = useContext(AppContext);

    useLayoutEffect(() => {
        const guard = { hasChanges, close, discard };
        ctx.exitGuardRef.current = guard;

        return () => {
            if (ctx.exitGuardRef.current === guard) {
                ctx.exitGuardRef.current = null;
            }
        };
    });
}

function deferUntilExit(ctx, action, { replacesEditor = false } = {}) {
    if (!hasUnsavedChanges(ctx)) {
        return false;
    }
    ctx.setPendingExitAction({ action, replacesEditor });

    return true;
}
