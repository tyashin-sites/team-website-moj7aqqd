'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { ROOM_FILM_NOTE, type RoomFilm as Film } from '@/lib/room-films';

/**
 * RoomFilm: a silent, looping room film.
 *
 * The lazy-loaded first frame is what the page paints. The MP4 is requested
 * only when the film nears the viewport, plays while it is on screen and pauses
 * when it leaves. With reduced motion nothing loads or moves until the visitor
 * presses play. A visitor's own play/pause always wins over the scroll logic.
 */
export function RoomFilm({
  film,
  sizes,
  caption = true,
  className = '',
}: {
  film: Film;
  sizes: string;
  caption?: boolean;
  className?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const choice = useRef<'play' | 'pause' | null>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = frame.current;
    const v = video.current;
    if (!el || !v) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    const sync = () => {
      const allowed = choice.current ? choice.current === 'play' : !motion.matches;
      // play() rejects when the browser blocks it (e.g. low-power mode); the
      // first frame and the Play button stay, which is the right fallback.
      if (visible && allowed) v.play().catch(() => {});
      else v.pause();
    };
    const load = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        if (!motion.matches) v.preload = 'auto';
        load.disconnect();
      },
      { rootMargin: '300px 0px' },
    );
    const view = new IntersectionObserver(
      (entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );
    load.observe(el);
    view.observe(el);
    motion.addEventListener('change', sync);
    return () => {
      load.disconnect();
      view.disconnect();
      motion.removeEventListener('change', sync);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    choice.current = v.paused ? 'play' : 'pause';
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const Icon = playing ? Pause : Play;
  return (
    <figure className={`card overflow-hidden ${className}`}>
      <div ref={frame} className="relative" style={{ aspectRatio: `${film.width} / ${film.height}` }}>
        <Image
          src={`/videos/${film.file}.jpg`}
          alt={film.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
        <video
          ref={video}
          className={`absolute inset-0 w-full h-full object-cover ${started ? '' : 'opacity-0'}`}
          src={`/videos/${film.file}.mp4`}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPlaying={() => setStarted(true)}
          onPause={() => setPlaying(false)}
        />
        {near ? (
          <button
            type="button"
            onClick={toggle}
            aria-label={`${playing ? 'Pause' : 'Play'} the ${film.room.toLowerCase()} film`}
            className="absolute bottom-2 right-2 z-10 w-11 h-11 rounded-full bg-ink/70 text-paper flex items-center justify-center hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            <Icon className="w-4 h-4" aria-hidden />
          </button>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="px-4 py-3 text-xs text-foreground/70 border-t border-foreground/10">
          {film.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** How the films were made. Goes next to every film or group of films. */
export function RoomFilmNote({ className = '' }: { className?: string }) {
  return <p className={`text-xs text-foreground/70 ${className}`}>{ROOM_FILM_NOTE}</p>;
}
