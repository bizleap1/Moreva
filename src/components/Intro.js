"use client";

import { useEffect, useRef, useState } from "react";

// The opening. A counter runs from 0 to 100 at a calm, steady pace while the film loads behind it.
// It never runs ahead of the real loading, and it never finishes faster than MIN_TIME, so it always
// reads as a deliberate opening rather than a flash. Then it lifts away like a curtain.
const ENOUGH = 0.42;    // share of the film that must be in hand before it may finish
const MIN_TIME = 1800;  // the counter takes at least this long to reach 100
const AT_MOST = 4000;   // never hold longer than this, however slow the network

export default function Intro() {
    const [state, setState] = useState("in");
    const [count, setCount] = useState(0);
    const loaded = useRef(0);

    useEffect(() => {
        const root = document.documentElement;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        // arriving from another page of the site (client navigation): no opening, just the hero
        const visited = sessionStorage.getItem("moreva-intro") === "1" && performance.now() > AT_MOST;
        if (reduced || visited) {
            root.classList.add("is-ready");
            setState("gone");
            return;
        }
        try { sessionStorage.setItem("moreva-intro", "1"); } catch { }
        root.classList.add("is-intro");
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
        window.scrollTo(0, 0);

        const onProgress = (e) => { loaded.current = Math.max(loaded.current, e.detail); };
        window.addEventListener("film-progress", onProgress);

        const start = performance.now();
        let shown = 0;
        let raf = 0;
        const timers = [];

        const finish = () => {
            root.classList.remove("is-intro");
            root.classList.add("is-ready");
            setState("out");
            timers.push(setTimeout(() => setState("gone"), 1000));
        };

        const frame = (now) => {
            const t = now - start;
            // the pace the counter may not beat, eased so it slows a little near the end
            const k = Math.min(1, t / MIN_TIME);
            const paced = 100 * (1 - Math.pow(1 - k, 2.2));
            // and the share actually loaded (or everything, once we have waited long enough)
            const real = t > AT_MOST ? 100 : Math.min(100, (loaded.current / ENOUGH) * 100);
            const target = Math.min(paced, real);
            shown += (target - shown) * 0.18;
            if (target >= 100 && shown > 99.5) shown = 100;
            setCount(Math.floor(shown));
            if (shown >= 100) {
                timers.push(setTimeout(finish, 200));
                return;
            }
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("film-progress", onProgress);
            timers.forEach(clearTimeout);
            root.classList.remove("is-intro");
        };
    }, []);

    if (state === "gone") return null;
    return (
        <div className={`intro${state === "out" ? " is-out" : ""}`} aria-hidden="true">
            <div className="intro-mark">
                <div className="intro-logo">
                    <img src="/images/logo.png" alt="" width="544" height="120" />
                </div>
                <p className="intro-note">From our farm to your day</p>
                <div className="intro-meta">
                    <span className="intro-line">
                        <span style={{ transform: `scaleX(${(count / 100).toFixed(3)})` }} />
                    </span>
                    <span className="intro-count">{String(count).padStart(2, "0")}%</span>
                </div>
            </div>
        </div>
    );
}