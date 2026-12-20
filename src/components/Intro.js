"use client";

import { useEffect, useState } from "react";

// The opening. It holds the page still until enough of the film has arrived, so the first scroll
// plays as a film instead of jumping from scene to scene, then dissolves into the hero.
// Every wait is measured from when the page started loading, not from when React woke up, because
// in development React can take several seconds to hydrate and the opening must not wait for it.
const ENOUGH = 0.42;   // share of the film that must be in hand
const AT_MOST = 2600;  // never hold longer than this, however slow the network
const AT_LEAST = 1100; // never flash past, however fast it is

export default function Intro() {
    const [state, setState] = useState("in");
    const [loaded, setLoaded] = useState(0);

    useEffect(() => {
        const late = performance.now() > AT_MOST;
        if (late || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            // the stylesheet has already faded it out on its own; do not flash it back
            setState("gone");
            return;
        }
        const root = document.documentElement;
        root.classList.add("is-intro");
        window.scrollTo(0, 0);

        let leaving = false;
        const leave = () => {
            if (leaving) return;
            leaving = true;
            setTimeout(() => {
                root.classList.remove("is-intro");
                root.classList.add("is-ready");
                setState("out");
                setTimeout(() => setState("gone"), 760);
            }, Math.max(0, AT_LEAST - performance.now()));
        };

        const onProgress = (e) => {
            setLoaded(e.detail);
            if (e.detail >= ENOUGH) leave();
        };
        window.addEventListener("film-progress", onProgress);
        const cap = setTimeout(leave, Math.max(0, AT_MOST - performance.now()));

        return () => {
            window.removeEventListener("film-progress", onProgress);
            clearTimeout(cap);
            root.classList.remove("is-intro");
        };
    }, []);

    if (state === "gone") return null;
    return (
        <div className={`intro${state === "out" ? " is-out" : ""}`} aria-hidden="true">
            <div className="intro-mark">
                <img src="/images/logo.png" alt="" width="544" height="120" />
                <span className="intro-line">
                    <span style={{ transform: `scaleX(${Math.min(1, loaded / ENOUGH).toFixed(3)})` }} />
                </span>
            </div>
        </div>
    );
}