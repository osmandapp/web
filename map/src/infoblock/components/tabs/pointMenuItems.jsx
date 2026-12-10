import React from 'react';
import { Box } from '@mui/material';
import ContentCutOutlinedIcon from '@mui/icons-material/ContentCutOutlined';
import PointManager from '../../../manager/PointManager';
import { getSegments, legProfile } from './routeGroups';
import { ReactComponent as DeleteIcon } from '../../../assets/icons/ic_action_delete_outlined.svg';
import { ReactComponent as TrimBeforeIcon } from '../../../assets/icons/ic_action_trim_left.svg';
import { ReactComponent as TrimAfterIcon } from '../../../assets/icons/ic_action_trim_right.svg';
import { ReactComponent as SplitBeforeIcon } from '../../../assets/icons/ic_action_split_before.svg';
import { ReactComponent as SplitAfterIcon } from '../../../assets/icons/ic_action_split_after.svg';
import { ReactComponent as JoinIcon } from '../../../assets/icons/ic_action_join_segments.svg';
import { ReactComponent as MoveIcon } from '../../../assets/icons/ic_action_item_move.svg';

// PROTOTYPE #3480: menu of one route point, the same for the ⋮ button of a row in the Route tab
// and for a right click on the point on the map. Items in iOS order (PlanRoutePointMenuViewController),
// Split / Join from Android; dividers between the groups move | trim | split/join | route type | delete.

export function routeProfileIcon(ctx, key) {
    const profile = (ctx.trackRouter?.listProfiles?.() ?? []).find((p) => p.key === key);
    return profile?.icon ?? <Box sx={{ width: 24, height: 24 }} />;
}

// run(fn) wraps an action (closes the menu first); onMove, onCut, onProfileBefore and onProfileAfter
// are optional: without onMove / onCut there is no "Move Point" / "Cut after this point" item
export function buildPointMenuItems({ ctx, t, points, index, run, onMove, onCut, onProfileBefore, onProfileAfter }) {
    const items = PointManager.getPointMenuItems(points, index);
    const segment = getSegments(points).find((sg) => index >= sg.start && index <= sg.end);
    const list = [
        onMove && {
            id: 'se-route-point-move',
            icon: <MoveIcon />,
            label: t('web:move_point'),
            onClick: run(() => onMove(index)),
        },
        items.trimBefore && {
            id: 'se-route-point-trim-before',
            icon: <TrimBeforeIcon />,
            label: t('trim_before'),
            onClick: run(() => PointManager.trimBefore(index, ctx)),
        },
        items.trimAfter && {
            id: 'se-route-point-trim-after',
            icon: <TrimAfterIcon />,
            label: t('trim_after'),
            onClick: run(() => PointManager.trimAfter(index, ctx)),
        },
        onCut &&
            segment &&
            index < segment.end - 1 && {
                id: 'se-route-point-cut-after',
                icon: <ContentCutOutlinedIcon />,
                label: t('web:plan_route_cut_after'),
                onClick: run(() => onCut(index)),
            },
        items.splitBefore && {
            id: 'se-route-point-split-before',
            icon: <SplitBeforeIcon />,
            label: t('plan_route_split_before'),
            onClick: run(() => PointManager.split(index - 1, ctx)),
        },
        items.splitAfter && {
            id: 'se-route-point-split-after',
            icon: <SplitAfterIcon />,
            label: t('plan_route_split_after'),
            onClick: run(() => PointManager.split(index, ctx)),
        },
        (items.joinBefore || items.joinAfter) && {
            id: 'se-route-point-join',
            icon: <JoinIcon />,
            label: t('join_segments'),
            onClick: run(() => PointManager.join(items.joinBefore ? index - 1 : index, ctx)),
        },
        items.profileBefore &&
            onProfileBefore && {
                id: 'se-route-point-profile-before',
                icon: routeProfileIcon(ctx, legProfile(points, index - 1)),
                label: t('change_route_type_before'),
                onClick: onProfileBefore,
            },
        items.profileAfter &&
            onProfileAfter && {
                id: 'se-route-point-profile-after',
                icon: routeProfileIcon(ctx, legProfile(points, index)),
                label: t('change_route_type_after'),
                onClick: onProfileAfter,
            },
        {
            id: 'se-route-point-delete',
            icon: <DeleteIcon />,
            label: t('delete_point'),
            onClick: run(() => PointManager.deletePoint(index, ctx)),
        },
    ].filter(Boolean);
    const groupOf = (id) =>
        id.includes('move')
            ? -1
            : id.includes('trim') || id.includes('cut')
              ? 0
              : id.includes('split') || id.includes('join')
                ? 1
                : id.includes('profile')
                  ? 2
                  : 3;
    return list.map((it, i) => ({ ...it, dividerBefore: i > 0 && groupOf(it.id) !== groupOf(list[i - 1].id) }));
}
