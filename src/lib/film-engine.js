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

// Loads the pictures: first a few across the whole film, then the gaps.
export function loadFilm({ folder, count }, onPicture) {
    const pictures = [];
    const order = [];
    const seen = new Set();
    for (let step = 16; step >= 1; step /= 2) {
        for (let i = 0; i < count; i += step) {
            if (!seen.has(i)) {
                seen.add(i);
                order.push(i);
            }
        }
        if (!seen.has(count - 1)) {
            seen.add(count - 1);
            order.push(count - 1);
        }
    }

    let next = 0;
    let stopped = false;
    const loadNext = () => {
        if (stopped || next >= order.length) return;
        const i = order[next++];
        const img = new Image();
        img.onload = () => {
            pictures[i] = img;
            if (!stopped) onPicture(i);
            loadNext();
        };
        img.onerror = loadNext;
        img.src = `/film/${folder}/${String(i + 1).padStart(4, "0")}.webp`;
    };
    for (let i = 0; i < 8; i++) loadNext();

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
export function drawPicture(ctx, img, w, h, fit, menu, top = 0) {
    const cover = Math.max(w / img.width, h / img.height);
    const whole = Math.min(cover, (h - menu) / img.height);
    const scale = cover + (whole - cover) * fit;
    const iw = img.width * scale;
    const ih = img.height * scale;
    const x = (w - iw) / 2;
    const y = ((h - ih) / 2) * (1 - fit) * (1 - top) + (h - ih) * fit;
    const right = x + iw;
    if (x > 0) {
        ctx.drawImage(img, 0, 0, 2, img.height, 0, y, x + 1, ih);
        ctx.drawImage(img, img.width - 2, 0, 2, img.height, right - 1, y, w - right + 1, ih);
    }
    if (y > 0) {
        ctx.drawImage(img, 0, 0, img.width, 2, x, 0, iw, y + 1);
        if (x > 0) {
            ctx.drawImage(img, 0, 0, 2, 2, 0, 0, x + 1, y + 1);
            ctx.drawImage(img, img.width - 2, 0, 2, 2, right - 1, 0, w - right + 1, y + 1);
        }
    }
    ctx.drawImage(img, x, y, iw, ih);
}