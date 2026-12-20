"use client";

import { useEffect, useRef } from "react";
import { chapters, film } from "@/data/film";
import { getProduct, rupees } from "@/data/products";
import { clamp, drawPicture, filmAt, loadFilm, progressAt } from "@/lib/film-engine";
import AddToCart from "./AddToCart";

const powder = getProduct("moreva-moringa-powder-100g");

export default function Story() {
  const root = useRef(null);
  const stage = useRef(null);
  const goTo = useRef(() => { });

  useEffect(() => {
    const section = root.current;
    const box = stage.current;
    const canvas = box.querySelector("canvas");
    const shade = box.querySelector(".stage-shade");
    const ctx = canvas.getContext("2d");
    const panels = [...section.querySelectorAll("[data-panel]")];
    const texts = panels.map((panel) => panel.querySelector(".panel-text"));
    const bar = box.querySelector(".chapters");
    const buttons = [...box.querySelectorAll("[data-chapter]")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let w = 0, h = 0, offset = 0, stops = [0, 1, 2, 3, 4];
    let set = null, reel = null, current = -1, raf = 0, last = 0;
    let visible = true, wanted = -1, shown = -1, shownFit = -1, chapter = -1;

    const wake = () => {
      if (!raf && visible && !reduced.matches) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const draw = () => {
      if (!reel) return;
      wanted = Math.round(filmAt(current, film.stops) * (set.count - 1));
      const found = reel.nearest(wanted);
      const end = clamp((current - 3.25) / 0.65);
      const fit = end * end * (3 - 2 * end);
      const start = clamp(1 - current / 0.6);
      const top = w < 800 ? 1 : start * start * (3 - 2 * start);
      const frame = fit - top;
      if (!found || (found.index === shown && frame === shownFit)) return;
      drawPicture(ctx, found.img, canvas.width, canvas.height, fit, w < 800 ? 0 : (84 / h) * canvas.height, top);
      shown = found.index;
      shownFit = frame;
    };

    // Each chapter owns one screen of scroll. A line is solid while its own screen is centred and
    // dissolves into the next one at the hand-over, so the story never goes blank.
    const fadeTexts = (goal) => {
      const drift = 0.5;
      const leaving = box.getBoundingClientRect().bottom;
      // "goal" is where the page is, "current" is where the film has eased to. Shifting the words
      // by the difference keeps a line and its scene together even on a hard fling.
      const lag = goal - current;
      panels.forEach((panel, i) => {
        const r = panel.getBoundingClientRect();
        const rel = (r.top + r.height / 2 - h / 2) / r.height + lag;
        let o = clamp((0.5 - Math.abs(rel)) / 0.17);
        if (i === 0 && r.top >= -1) o = 1;
        if (i === panels.length - 1) {
          // solid while the film is pinned, then gone before the film slides off, so the words
          // never end up sitting on the cream section below
          o = Math.min(r.bottom <= h + 1 ? 1 : o, clamp((leaving - h * 0.45) / (h * 0.55)));
        }
        const text = texts[i];
        // the words drift at half the scroll speed, so they stay on screen while they are readable
        const par = -rel * r.height * drift - lag * r.height;
        text.style.setProperty("--par", `${par.toFixed(1)}px`);
        text.style.opacity = o.toFixed(3);
        text.style.visibility = o === 0 ? "hidden" : "visible";
      });
    };

    function tick(now) {
      raf = 0;
      const goal = progressAt(window.scrollY - offset, stops);
      const dt = Math.min(400, now - last);
      last = now;
      current = current < 0 ? goal : current + (goal - current) * (1 - Math.exp(-dt / 125));
      if (Math.abs(goal - current) < 0.0004) current = goal;
      draw();
      // Dark on the left for the first scene, and again while text sits on the bright steel tray.
      const tray = Math.min(clamp((current - 1.5) / 0.25), clamp((2.5 - current) / 0.25));
      const bright = clamp((current - 2.35) / 0.4);
      shade.style.opacity = Math.max(0, 1 - current * 1.6, tray, bright);
      bar.classList.toggle("is-on", current > 0.3);
      fadeTexts(goal);
      const active = Math.round(current);
      if (active !== chapter) {
        chapter = active;
        buttons.forEach((b, i) => (i === active ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
      }
      if (current !== goal) wake();
    }

    const measure = () => {
      if (reduced.matches) return;
      w = box.clientWidth;
      h = box.clientHeight;
      const wantedSet = w < 800 ? film.mobile : film.desktop;
      if (set !== wantedSet) {
        reel?.stop();
        set = wantedSet;
        reel = loadFilm(
          set,
          film.stops,
          (i) => {
            if (Math.abs(i - wanted) < Math.abs(shown - wanted) || shown < 0) wake();
          },
          (p) => window.dispatchEvent(new CustomEvent("film-progress", { detail: p })),
        );
      }
      const dpr = Math.min(window.devicePixelRatio || 1, w < 800 ? 2 : 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      shown = -1;
      const header = parseFloat(getComputedStyle(box).top) || 0;
      const top = section.getBoundingClientRect().top + window.scrollY;
      offset = top - header;
      stops = panels.map((panel, i) => {
        if (i === 0) return 0;
        if (i === panels.length - 1) return section.offsetHeight - h;
        return panel.getBoundingClientRect().top + window.scrollY - top + panel.offsetHeight / 2 - h / 2;
      });
      wake();
    };

    goTo.current = (i) => {
      if (reduced.matches) panels[i].scrollIntoView();
      else window.scrollTo({ top: offset + stops[i], behavior: "smooth" });
    };

    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    const sizer = new ResizeObserver(measure);
    watcher.observe(section);
    sizer.observe(box);
    sizer.observe(section);
    window.addEventListener("scroll", wake, { passive: true });
    reduced.addEventListener("change", measure);

    return () => {
      cancelAnimationFrame(raf);
      visible = false;
      reel?.stop();
      watcher.disconnect();
      sizer.disconnect();
      window.removeEventListener("scroll", wake);
      reduced.removeEventListener("change", measure);
    };
  }, []);

  return (
    <section className="story" ref={root} aria-label="From our farm to your day">
      <div className="stage" ref={stage}>
        <div aria-hidden="true">
          <picture>
            <source media="(max-width: 799px)" srcSet="/images/harvest-mobile.webp" />
            <img className="layer" src="/images/harvest.webp" alt="" fetchPriority="high" />
          </picture>
          <canvas className="layer" />
          <div className="layer stage-scrim" />
          <div className="layer stage-shade" />
          <div className="stage-top" />
        </div>
        <nav className="chapters" aria-label="Story chapters">
          {chapters.map((name, i) => (
            <button key={name} type="button" data-chapter onClick={() => goTo.current(i)}>{name}</button>
          ))}
        </nav>
      </div>

      <div className="panels">
        <div className="panel panel-hero" data-panel>
          <img className="still" src="/images/harvest.webp" alt="" loading="lazy" />
          <div className="panel-text">
            <h1>Moringa, <br />grown by us.</h1>
            <p>From our own farm in Vidisha, Madhya Pradesh.</p>
            <a className="button" href="#shop">Shop now</a>
          </div>
        </div>

        <div className="panel panel-right" data-panel>
          <img className="still" src="/images/film-leaf.webp" alt="" loading="lazy" />
          <div className="panel-text panel-card">
            <h2>It starts with one leaf.</h2>
            <ul>
              <li>Grown on our own farm</li>
              <li>Washed where it is picked</li>
              <li>The only ingredient in our powder</li>
            </ul>
          </div>
        </div>

        <div className="panel" data-panel>
          <img className="still" src="/images/film-sun.webp" alt="" loading="lazy" />
          <div className="panel-text">
            <h2>Dried by the sun.</h2>
            <p>Warm air carries the moisture away, and bright green turns to soft olive.</p>
          </div>
        </div>

        <div className="panel" data-panel>
          <img className="still" src="/images/film-mill.webp" alt="" loading="lazy" />
          <div className="panel-text">
            <h2>Milled until it&rsquo;s fine.</h2>
            <p>We mill it and pack it ourselves, in our own unit.</p>
          </div>
        </div>

        <div className="panel panel-end" data-panel>
          <img className="still" src="/images/film-pack.webp" alt="" loading="lazy" />
          <div className="panel-text">
            <h2>And now, <em>it&rsquo;s yours.</em></h2>
            <p>{powder.name}, {powder.size}. {rupees(powder.price)}</p>
            <div className="actions">
              <AddToCart product={powder} />
              <a className="text-link" href="/collections/moringa-tablets">Prefer tablets?</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
