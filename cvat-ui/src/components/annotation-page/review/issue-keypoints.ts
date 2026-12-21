// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

const HOVERED_POINT_CLASS = 'cvat-issue-hovered-point';

// Points (skeleton keypoints, points shapes) on the canvas that an issue region marks:
// every point whose center is inside the region, or the nearest one if the region holds none
// (a point issue is a small circle that may be placed just off the keypoint)
function issuePoints(issueID: number): SVGCircleElement[] {
    const region = window.document.getElementById(`cvat_canvas_issue_region_${issueID}`);
    const content = window.document.getElementById('cvat_canvas_content');
    if (!region || !content) {
        return [];
    }

    const rect = region.getBoundingClientRect();
    if (!rect.width && !rect.height) {
        return [];
    }

    const regionCenterX = rect.left + rect.width / 2;
    const regionCenterY = rect.top + rect.height / 2;
    const points = Array.from(content.querySelectorAll<SVGCircleElement>('circle:not(.cvat_canvas_issue_region)'))
        .map((circle) => {
            const box = circle.getBoundingClientRect();
            return { circle, x: box.left + box.width / 2, y: box.top + box.height / 2 };
        })
        .filter(({ x, y }) => x || y);

    const inside = points.filter(({ x, y }) => (
        x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom
    ));
    if (inside.length) {
        return inside.map(({ circle }) => circle);
    }

    // nearest point, but not one far away from the region
    const maxDistance = Math.max(rect.width, rect.height);
    let nearest: SVGCircleElement | null = null;
    let nearestDistance = Infinity;
    for (const { circle, x, y } of points) {
        const distance = Math.hypot(x - regionCenterX, y - regionCenterY);
        if (distance < nearestDistance) {
            nearest = circle;
            nearestDistance = distance;
        }
    }

    return nearest && nearestDistance <= maxDistance ? [nearest] : [];
}

export function highlightIssuePoints(issueID: number): void {
    for (const circle of issuePoints(issueID)) {
        circle.classList.add(HOVERED_POINT_CLASS);
    }
}

export function blurIssuePoints(): void {
    window.document.querySelectorAll(`.${HOVERED_POINT_CLASS}`).forEach((element) => {
        element.classList.remove(HOVERED_POINT_CLASS);
    });
}
