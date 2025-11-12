import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import CLOUDS from "vanta/dist/vanta.clouds.min";

// ✅ React wrapper for Vanta Clouds background
// Usage:
// <BackgroundWithVanta>
//   <YourContent />
// </BackgroundWithVanta>

export default function BackgroundWithVanta({
  options = {},
  children,
  className = "",
  style = {
    minHeight: "100vh",
    height: "100%",
    width: "100%",
    zIndex: -1,
    position: "absolute",
    top: 0,
    left: 0,
  },
}) {
  const containerRef = useRef(null);
  const vantaRef = useRef(null);

  useEffect(() => {
    if (!vantaRef.current) {
      vantaRef.current = CLOUDS({
        el: containerRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        skyColor: 0x87ceeb,
        cloudColor: 0xffffff,
        backgroundAlpha: 0.0,
        ...options,
      });
    }
    return () => {
      if (vantaRef.current) {
        vantaRef.current.destroy();
        vantaRef.current = null;
      }
    };
  }, [options]);

  return (
    <div ref={containerRef} className={className} style={style}>
      {children}
    </div>
  );
}
