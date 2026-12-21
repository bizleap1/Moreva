// The scroll film: numbered pictures in /public/film/desktop and /public/film/mobile.
export const film = {
    // "crop" trims each picture before it is drawn (shares of its size). Desktop loses the "Veo" mark in
    // the bottom-right corner; mobile loses the blurred bands the 16:9 clips were padded with.
    desktop: { folder: "desktop", count: 230, crop: { right: 0.045, bottom: 0.045 } },
    mobile: { folder: "mobile", count: 120, crop: { top: 0.11, bottom: 0.1 } },
    // Which picture is on screen when each chapter is centred (counted in desktop pictures).
    // The last number must be count - 1.
    stops: [0, 61, 119, 166, 229],
};

export const chapters = ["Farm", "Leaf", "Sun", "Mill", "Pack"];