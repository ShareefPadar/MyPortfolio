"use client";

import { useEffect, useRef, useState } from "react";
import PixelIcon from "@/components/px/PixelIcon";
import type { Film } from "@/lib/work";

/**
 * A study's film (made with Remotion in video/mizan, from the study's own screens), with its own
 * music. Looping and inline; it starts muted, because browsers only play muted video on their
 * own, and the sound button turns sound on. Its files load only when it comes near the screen, and
 * it plays only while on screen: for everyone, reduced motion included (Shareef's call). The play
 * button shows only if the browser refuses to autoplay.
 */
const FilmVideo = ({ film, className = "" }: { film: Film; className?: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [blocked, setBlocked] = useState(false); // the browser refused to autoplay
  const [sound, setSound] = useState(false);

  const seen = useRef(false); // at least a quarter of it on screen
  const loaded = useRef(false);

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
      if (loaded.current && seen.current)
        v.play().then(() => setBlocked(false), () => setBlocked(true));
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
  }, [near]);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = sound;
    setSound(!sound);
    setNear(true);
    if (!sound && v.paused && seen.current) v.play().catch(() => {});
  };

  const start = () => {
    setNear(true);
    ref.current?.play().then(() => setBlocked(false), () => {});
  };

  return (
    <div className={`${film.mp4.includes("/mizan-video") ? "@container/mizan " : ""}relative ${className}`}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={film.poster}
        aria-label={film.label}
        data-mp4={film.mp4}
        data-webm={film.webm}
        data-play={film.play}
        data-sound-on={film.soundOn}
        data-sound-off={film.soundOff}
        width={1920}
        height={1080}
        className="block aspect-video h-auto w-full bg-panel"
      >
        {near && <source src={film.webm} type="video/webm" />}
        {near && <source src={film.mp4} type="video/mp4" />}
      </video>
      {/* The same secondary button, bottom right: it says what a press will do. On the Mizan film,
          when small (phones, the home plate), it shows its icon alone, so it never covers the film's captions; the words stay for screen readers */}
      <span className="focusable absolute bottom-12 right-12">
        <button
          type="button"
          onClick={toggleSound}
          className="@max-[560px]/mizan:w-[44px] @max-[560px]/mizan:justify-center @max-[560px]/mizan:h-[44px] @max-[560px]/mizan:p-0 sp sp-neutral-4 sp-s4 inline-flex min-h-[44px] items-center gap-8 px-[13px] py-[8px] font-pix text-[11px] uppercase leading-none text-ink"
        >
          <span className="hidden @max-[560px]/mizan:block"><PixelIcon name={sound ? "sound" : "mute"} size={16} /></span>
          <span className="@max-[560px]/mizan:sr-only">{sound ? film.soundOff : film.soundOn}</span>
        </button>
      </span>
      {blocked && (
        // The site's secondary button (px/Button's sprite plate), which has no onClick of its own
        <span className="focusable absolute bottom-12 left-12">
          <button
            type="button"
            onClick={start}
            className="sp sp-neutral-4 sp-s4 inline-flex min-h-[44px] items-center gap-8 px-[13px] py-[8px] font-pix text-[11px] uppercase leading-none text-ink"
          >
            <PixelIcon name="play" size={8} />
            {film.play}
          </button>
        </span>
      )}
    </div>
  );
};

export default FilmVideo;
