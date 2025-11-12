import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import CELLS from "vanta/dist/vanta.cells.min.js";

export default function VantaBackground() {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

  useEffect(() => {
    const updateSize = () => {
      if (vantaRef.current && vantaEffect) {
        vantaRef.current.style.width = `${window.innerWidth}px`;
        vantaRef.current.style.height = `${window.innerHeight}px`;
      }
    };

    if (!vantaEffect) {
      const isMobile = window.innerWidth < 768;

      setVantaEffect(
        CELLS({
          el: vantaRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: window.innerHeight,
          minWidth: window.innerWidth,
          scale: 1.0,
          color1: 0x309a9a, // کدی که خودت انتخاب کردی
          color2: 0x77c6ed,
          size: isMobile ? 1.0 : 1.9,
          speed: 1.4,
        })
      );
    }

    updateSize();
    window.addEventListener("resize", updateSize);

    return () => {
      window.removeEventListener("resize", updateSize);
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div
      ref={vantaRef}
      className="w-full h-screen"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
      }}
    ></div>
  );
}
