"use client";

import { useEffect, useState } from "react";

export default function SiteLoader({
  children,
}: {
  children: React.ReactNode;
}) {
  const [count, setCount] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const startTime = performance.now();
    let frameId = 0;
    let hideTimeout: number;

    const animate = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const nextValue = Math.min(20, Math.floor((elapsed / 1500) * 20));

      setCount(nextValue);

      if (nextValue < 20) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);

    hideTimeout = window.setTimeout(() => {
      setCount(20);
      setIsLeaving(true);
    }, 2000);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(hideTimeout);
    };
  }, []);

  return (
    <>
      <div
        className={`site-loader ${
          isLeaving ? "site-loader--hidden" : ""
        }`}
        aria-live="polite"
        aria-busy={!isLeaving}
      >
        <div className="site-loader__content">
          <div className="site-loader__number">{count}</div>
          <p className="site-loader__text">years of experience</p>
        </div>
      </div>

      {children}
    </>
  );
}