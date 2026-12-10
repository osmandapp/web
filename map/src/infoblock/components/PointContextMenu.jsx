import {
    ClickAwayListener,
    Divider,
    Grid,
    IconButton,
    ListSubheader,
    MenuItem,
    MenuList,
    Paper,
    Popper,
} from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import AppContext from '../../context/AppContext';
import { legProfile, profileRangeAfter, profileRangeBefore } from './tabs/routeGroups';
import PointManager from '../../manager/PointManager';
import { findPointIndex } from '../../manager/track/TrackOperations';
import { Close } from '@mui/icons-material';

export default function PointContextMenu({ anchorEl }) {
    const ctx = useContext(AppContext);

    const [open, setOpen] = useState(false);
    const [pointInd, setPointInd] = useState(-1);

    useEffect(() => {
        if (anchorEl) {
            setPointInd(findPointIndex(ctx.selectedGpxFile.points, ctx.pointContextMenu.pointId));
        }
    }, [anchorEl]);

    function closeContextMenu() {
        ctx.setPointContextMenu({});
    }

    function deletePoint() {
        closeContextMenu();
        if (pointInd !== -1) {
            PointManager.deletePoint(pointInd, ctx);
        } else {
            deleteWpt(ctx.pointContextMenu.coord);
        }
    }

    function deleteWpt(coord) {
        let ind = ctx.selectedGpxFile.wpts.findIndex((point) => point.lat === coord.lat && point.lon === coord.lng);
        if (ind !== -1) {
            PointManager.deleteWpt(ind, ctx);
        }
    }

    function trimBefore() {
        closeContextMenu();
        PointManager.trimBefore(pointInd, ctx);
    }

    function trimAfter() {
        closeContextMenu();
        PointManager.trimAfter(pointInd, ctx);
    }

    // PROTOTYPE #3480 dropdown of types for the iOS before/after ranges, no dialog
    function openRouteTypeMenu(range) {
        const anchor = { current: anchorEl };
        const points = ctx.selectedGpxFile.points;
        closeContextMenu();
        ctx.setTrackProfileManager({ menu: { anchor, ...range, current: legProfile(points, range.from) } });
    }

    function changeProfileBefore() {
        openRouteTypeMenu(profileRangeBefore(ctx.selectedGpxFile.points, pointInd));
    }

    function changeProfileAfter() {
        openRouteTypeMenu(profileRangeAfter(ctx.selectedGpxFile.points, pointInd));
    }

    function splitBefore() {
        closeContextMenu();
        PointManager.split(pointInd - 1, ctx);
    }

    function splitAfter() {
        closeContextMenu();
        PointManager.split(pointInd, ctx);
    }

    function joinBefore() {
        closeContextMenu();
        PointManager.join(pointInd - 1, ctx);
    }

    function joinAfter() {
        closeContextMenu();
        PointManager.join(pointInd, ctx);
    }

    // Plan Route redesign (#3480): iOS order and names (PlanRoutePointMenuViewController),
    // Split / Join are Android-only items; only actions that web already has
    const Buttons = () => {
        const items = PointManager.getPointMenuItems(ctx.selectedGpxFile.points, pointInd);
        const groups = [
            [
                items.trimBefore && ['trim-before', 'Trim before', trimBefore],
                items.trimAfter && ['trim-after', 'Trim after', trimAfter],
            ],
            [
                items.splitBefore && ['split-before', 'Split before', splitBefore],
                items.splitAfter && ['split-after', 'Split after', splitAfter],
                items.joinBefore && ['join-before', 'Join segments before', joinBefore],
                items.joinAfter && ['join-after', 'Join segments after', joinAfter],
            ],
            [
                items.profileBefore && ['profile-before', 'Change route type before', changeProfileBefore],
                items.profileAfter && ['profile-after', 'Change route type after', changeProfileAfter],
            ],
        ]
            .map((g) => g.filter(Boolean))
            .filter((g) => g.length > 0);
        const last = ctx.selectedGpxFile.points.length - 1;
        const title = pointInd === 0 ? 'Start point' : pointInd === last ? 'Destination' : `Point ${pointInd + 1}`;
        return (
            <div>
                <ListSubheader sx={{ lineHeight: '32px', fontSize: 12 }}>{title}</ListSubheader>
                {groups.map((group, gi) => [
                    gi > 0 && <Divider key={'d' + gi} />,
                    ...group.map(([id, label, action]) => (
                        <MenuItem key={id} id={`se-point-context-menu-${id}`} onClick={action}>
                            {label}
                        </MenuItem>
                    )),
                ])}
                <Divider />
                <MenuItem id="se-point-context-menu-delete" onClick={deletePoint} sx={{ color: '#d32f2f' }}>
                    Delete point
                </MenuItem>
            </div>
        );
    };

    const handleClose = (event) => {
        event.preventDefault();
        closeContextMenu();
        if (anchorEl) {
            return;
        }
        setOpen(false);
    };

    return (
        <>
            {pointInd !== -1 && (
                <Popper open={!!anchorEl} anchorEl={anchorEl}>
                    <ClickAwayListener onClickAway={handleClose}>
                        <Grid container spacing={2}>
                            <Grid item xs={10}>
                                <Paper id="se-point-context-menu">
                                    <div style={{ maxHeight: '60vh', overflow: 'auto', minWidth: 230 }}>
                                        <MenuList
                                            autoFocusItem={open}
                                            id="menu-list-grow"
                                            sx={{
                                                '& .MuiMenuItem-root': {
                                                    minHeight: '36px !important',
                                                    fontSize: '14px',
                                                },
                                            }}
                                        >
                                            <Buttons />
                                        </MenuList>
                                    </div>
                                </Paper>
                            </Grid>
                            <Grid item xs={2}>
                                <IconButton
                                    id="se-point-context-menu-close"
                                    sx={{
                                        backgroundColor: 'white',
                                        padding: '3px !important',
                                        ml: -4,
                                        mt: -1,
                                        '&:hover': { backgroundColor: 'white' },
                                    }}
                                    variant="contained"
                                    type="button"
                                    onClick={() => ctx.setPointContextMenu({})}
                                >
                                    <Close sx={{ fontSize: '0.8rem !important' }} fontSize="small" />
                                </IconButton>
                            </Grid>
                        </Grid>
                    </ClickAwayListener>
                </Popper>
            )}
        </>
    );
}
