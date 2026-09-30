import { useEffect, useRef, useState } from "react";
import "./ScrollSpyNav.css";

export type ScrollSpyVariant = "dots" | "labels" | "ticks";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Intro" },
  { id: "about", label: "About" },
  { id: "background", label: "Background" },
  { id: "work", label: "Projects" },
  { id: "contact", label: "Contact" },
];

interface ScrollSpyNavProps {
  variant: ScrollSpyVariant;
}

/** Tracks which section's top is closest to (but above) the viewport's
    vertical center, so the active item flips right as a section takes
    over the middle of the screen rather than at its very first pixel. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const onScroll = () => {
      const center = window.innerHeight / 2;
      let closest = elements[0];
      let closestDist = Infinity;
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= center) {
          const dist = center - rect.top;
          if (dist < closestDist) {
            closestDist = dist;
            closest = el;
          }
        }
      }
      if (closest) setActive(closest.id);
    };

    let frame = 0;
    const onScrollThrottled = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        onScroll();
        frame = 0;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScrollThrottled, { passive: true });
    window.addEventListener("resize", onScrollThrottled);
    return () => {
      window.removeEventListener("scroll", onScrollThrottled);
      window.removeEventListener("resize", onScrollThrottled);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function ScrollSpyNav({ variant }: ScrollSpyNavProps) {
  const ids = useRef(NAV_ITEMS.map((item) => item.id)).current;
  const active = useActiveSection(ids);

  if (variant === "dots") {
    return (
      <nav className="spy spy--dots" aria-label="Section navigation">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`spy-dot-row${active === item.id ? " is-active" : ""}`}
            onClick={() => scrollToSection(item.id)}
          >
            <span className="spy-dot-label">{item.label}</span>
            <span className="spy-dot" aria-hidden="true" />
          </button>
        ))}
      </nav>
    );
  }

  if (variant === "labels") {
    return (
      <nav className="spy spy--labels" aria-label="Section navigation">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`spy-label-row${active === item.id ? " is-active" : ""}`}
            onClick={() => scrollToSection(item.id)}
          >
            <span className="spy-label-tick" aria-hidden="true" />
            <span className="spy-label-text">{item.label}</span>
          </button>
        ))}
      </nav>
    );
  }

  const activeIndex = NAV_ITEMS.findIndex((item) => item.id === active);

  return (
    <nav className="spy spy--ticks" aria-label="Section navigation">
      {NAV_ITEMS.map((item, i) => (
        <button
          key={item.id}
          type="button"
          className={`spy-tick-row${active === item.id ? " is-active" : ""}${
            i < activeIndex ? " is-past" : ""
          }`}
          onClick={() => scrollToSection(item.id)}
        >
          <span className="spy-tick-num">{String(i + 1).padStart(2, "0")}</span>
          <span className="spy-tick-line" aria-hidden="true" />
          <span className="spy-tick-text">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
