"use client";

import { useEffect, useRef, useState } from "react";
import PixelIcon from "@/components/px/PixelIcon";
import { MIZAN_VIDEO } from "@/lib/work";

/**
 * The Mizan film (made with Remotion from Mizan's real CSS and screens, in video/mizan), with its
 * own music. Looping and inline; it starts muted, because browsers only play muted video on their
 * own, and the sound button turns sound on. Its files load only when it comes near the screen, and
 * it plays only while on screen. With reduced motion on, it shows the poster and a play button, and
 * starts only when asked, with the video's own controls (sound included).
 */
const MizanVideo = ({ className = "" }: { className?: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [asked, setAsked] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const seen = useRef(false); // at least a quarter of it on screen
  const loaded = useRef(false);
  const still = reduced && !asked;

  // Fetch the files once it comes within a screen of the viewport
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  // Play while on screen, pause off it. load() runs once, before any play(): a load() after
  // play() would cancel it, which is what happens when the film sits at the top of a page.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (near && !loaded.current) {
      loaded.current = true;
      v.load();
    }
    const apply = () => {
      if (loaded.current && seen.current && !still) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        seen.current = e.isIntersecting;
        apply();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    apply();
    return () => io.disconnect();
  }, [near, still]);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = sound;
    setSound(!sound);
    setNear(true);
    if (!sound && v.paused && seen.current) v.play().catch(() => {});
  };

  const start = () => {
    setAsked(true);
    setNear(true);
  };

  return (
    <div className={`relative ${className}`}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={MIZAN_VIDEO.poster}
        aria-label={MIZAN_VIDEO.label}
        data-mp4={MIZAN_VIDEO.mp4}
        data-webm={MIZAN_VIDEO.webm}
        data-play={MIZAN_VIDEO.play}
        data-sound-on={MIZAN_VIDEO.soundOn}
        data-sound-off={MIZAN_VIDEO.soundOff}
        controls={reduced && asked}
        width={1920}
        height={1080}
        className="block aspect-video h-auto w-full bg-panel"
      >
        {near && <source src={MIZAN_VIDEO.webm} type="video/webm" />}
        {near && <source src={MIZAN_VIDEO.mp4} type="video/mp4" />}
      </video>
      {!reduced && (
        // The same secondary button, bottom right: it says what a press will do
        <span className="focusable absolute bottom-12 right-12">
          <button
            type="button"
            onClick={toggleSound}
            className="sp sp-neutral-4 sp-s4 inline-flex min-h-[44px] items-center gap-8 px-[13px] py-[8px] font-pix text-[11px] uppercase leading-none text-ink"
          >
            {sound ? MIZAN_VIDEO.soundOff : MIZAN_VIDEO.soundOn}
          </button>
        </span>
      )}
      {reduced && !asked && (
        // The site's secondary button (px/Button's sprite plate), which has no onClick of its own
        <span className="focusable absolute bottom-12 left-12">
          <button
            type="button"
            onClick={start}
            className="sp sp-neutral-4 sp-s4 inline-flex min-h-[44px] items-center gap-8 px-[13px] py-[8px] font-pix text-[11px] uppercase leading-none text-ink"
          >
            <PixelIcon name="play" size={8} />
            {MIZAN_VIDEO.play}
          </button>
        </span>
      )}
    </div>
  );
};

export default MizanVideo;
