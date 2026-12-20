// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

import { useEffect, useRef } from 'react';

// Hover handlers for an on-canvas issue (collapsed label or expanded dialog).
// React fires no mouseleave when the hovered element unmounts (clicking the label,
// collapsing or resolving the dialog), so end the hover on unmount too,
// otherwise the issue region would stay highlighted.
export default function useIssueHover(onHoverStart: () => void, onHoverEnd: () => void): {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
} {
    const hovered = useRef(false);
    const latestOnHoverEnd = useRef(onHoverEnd);
    latestOnHoverEnd.current = onHoverEnd;

    useEffect(() => () => {
        if (hovered.current) {
            latestOnHoverEnd.current();
        }
    }, []);

    return {
        onMouseEnter: () => {
            hovered.current = true;
            onHoverStart();
        },
        onMouseLeave: () => {
            hovered.current = false;
            onHoverEnd();
        },
    };
}
