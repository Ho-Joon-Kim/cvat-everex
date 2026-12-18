// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

// The number shown for an annotation object in the objects sidebar and the
// attribute-annotation switcher. clientID is renumbered on every job load and
// shifts whenever objects are added or removed elsewhere in the job, so people
// cannot use it to refer to an object. Use the last four digits of the server ID
// instead (kept zero-padded), and "new" until the object is first saved.
// Keep in sync with objectNumber() in cvat-canvas/src/typescript/shared.ts.
export function objectNumber(serverID: number | null | undefined): string {
    if (!serverID) return 'new';
    return String(serverID % 10000).padStart(4, '0');
}
