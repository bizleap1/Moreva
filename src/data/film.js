// The scroll film: numbered pictures in /public/film/desktop and /public/film/mobile.
export const film = {
    desktop: { folder: "desktop", count: 230 },
    mobile: { folder: "mobile", count: 120 },
    // Which picture is on screen when each chapter is centred (counted in desktop pictures).
    // The last number must be count - 1.
    stops: [0, 61, 119, 166, 229],
};

export const chapters = ["Farm", "Leaf", "Sun", "Mill", "Pack"];