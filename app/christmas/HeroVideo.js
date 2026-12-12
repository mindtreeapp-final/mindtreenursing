"use client";

import { useEffect, useRef, useState } from "react";

const FOLDER = "/christmas/Web/Web";

// Silent, looping offer video. Clicking it goes to the form, because the
// video itself shows a "Claim Now" button.
export default function HeroVideo() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    // visitors who asked for less motion see the still picture until they press play
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // browsers only start a video by itself when it is muted
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="xm-video">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="auto"
        poster={`${FOLDER}/santa_offer_poster.webp`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-hidden="true"
      >
        <source src={`${FOLDER}/santa_offer_1080p_muted.webm`} type="video/webm" />
        <source src={`${FOLDER}/santa_offer_1080p_muted.mp4`} type="video/mp4" />
      </video>

      <a
        href="#enquire"
        className="xm-video__link"
        aria-label="2-week OSCE training in New Zealand for NZD 800, a Christmas offer. Register now on the form."
      />

      <button type="button" className="xm-video__toggle" onClick={toggle}>
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
