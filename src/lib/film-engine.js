export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Turns scroll distance into chapter progress: 0 = first chapter, 4 = last.
export function progressAt(y, stops) {
    if (y <= stops[0]) return 0;
    for (let i = 1; i < stops.length; i++) {
        if (y <= stops[i]) return i - 1 + (y - stops[i - 1]) / (stops[i] - stops[i - 1]);
    }
    return stops.length - 1;
}

// Turns chapter progress into a position in the film, from 0 to 1.
export function filmAt(p, marks) {
    const i = Math.min(Math.floor(p), marks.length - 2);
    return (marks[i] + (marks[i + 1] - marks[i]) * (p - i)) / marks[marks.length - 1];
}

// Loads the pictures. The chapter stills come first so the chapter buttons always land on the right
// scene, then the rest in playing order, because that is the order the film is watched in. Loading
// a coarse spread first would leave gaps everywhere, and a gap is what makes the scroll jump.
export function loadFilm({ folder, count }, marks, onPicture, onProgress) {
    const pictures = [];
    const order = [];
    const seen = new Set();
    for (const i of [...marks, ...Array.from({ length: count }, (_, k) => k)]) {
        const j = Math.min(count - 1, Math.max(0, i));
        if (!seen.has(j)) {
            seen.add(j);
            order.push(j);
        }
    }

    let next = 0;
    let done = 0;
    let stopped = false;
    const step = () => {
        if (stopped || next >= order.length) return;
        const i = order[next++];
        const img = new Image();
        const after = () => {
            done += 1;
            if (!stopped) onProgress?.(done / order.length);
            step();
        };
        img.src = `/film/${folder}/${String(i + 1).padStart(4, "0")}.webp`;
        // decode before use, so drawing a picture during the scroll never stalls on unpacking it
        img.decode().then(() => {
            pictures[i] = img;
            if (!stopped) onPicture(i);
            after();
        }, after);
    };
    for (let i = 0; i < 8; i++) step();

    return {
        stop: () => {
            stopped = true;
        },
        // The wanted picture, or the closest one that has loaded, so the screen is never empty.
        nearest(i) {
            for (let d = 0; d < count; d++) {
                if (pictures[i - d]) return { img: pictures[i - d], index: i - d };
                if (pictures[i + d]) return { img: pictures[i + d], index: i + d };
            }
            return null;
        },
    };
}

// Fills the screen with a picture. As "fit" goes from 0 to 1, the picture moves back until all of it
// shows below the menu, and its own edge colours fill the space around it.
// "top" moves the picture from centred (0) to lined up with the top of the screen (1).
// "crop" trims the source first, as shares of its size: { top, bottom, left, right }. It removes the
// soft padded bands baked into the tall phone frames and the generator's mark in the corner.
export function drawPicture(ctx, img, w, h, fit, menu, top = 0, crop) {
    const c = crop || {};
    const sx = Math.round(img.width * (c.left || 0));
    const sy = Math.round(img.height * (c.top || 0));
    const sw = Math.round(img.width * (1 - (c.left || 0) - (c.right || 0)));
    const sh = Math.round(img.height * (1 - (c.top || 0) - (c.bottom || 0)));
    const cover = Math.max(w / sw, h / sh);
    const whole = Math.min(cover, (h - menu) / sh);
    const scale = cover + (whole - cover) * fit;
    const iw = sw * scale;
    const ih = sh * scale;
    const x = (w - iw) / 2;
    const y = ((h - ih) / 2) * (1 - fit) * (1 - top) + (h - ih) * fit;
    const right = x + iw;
    if (x > 0) {
        ctx.drawImage(img, sx, sy, 2, sh, 0, y, x + 1, ih);
        ctx.drawImage(img, sx + sw - 2, sy, 2, sh, right - 1, y, w - right + 1, ih);
    }
    if (y > 0) {
        ctx.drawImage(img, sx, sy, sw, 2, x, 0, iw, y + 1);
        if (x > 0) {
            ctx.drawImage(img, sx, sy, 2, 2, 0, 0, x + 1, y + 1);
            ctx.drawImage(img, sx + sw - 2, sy, 2, 2, right - 1, 0, w - right + 1, y + 1);
        }
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, iw, ih);
}