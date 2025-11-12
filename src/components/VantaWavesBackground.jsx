import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three"; // three.js الزامی است
import WAVES from "vanta/dist/vanta.waves.min";

const VantaWavesBackground = ({
  children,
  color = 0x1a237e, // رنگ اصلی امواج، می‌تونی Hex یا عدد base16 استفاده کنی
  waveHeight = 20.0,
  waveSpeed = 1.0,
  shininess = 50.0,
  zoom = 1.0,
  mouseControls = true,
  touchControls = true,
  gyroControls = false,
  style = {}, // برای استایل دلخواه div
}) => {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

  useEffect(() => {
    if (!vantaEffect) {
      const effect = WAVES({
        el: vantaRef.current,
        THREE: THREE,
        mouseControls: mouseControls,
        touchControls: touchControls,
        gyroControls: gyroControls,
        color: color,
        waveHeight: waveHeight,
        waveSpeed: waveSpeed,
        shininess: shininess,
        zoom: zoom,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
      });
      setVantaEffect(effect);
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [
    vantaEffect,
    color,
    waveHeight,
    waveSpeed,
    shininess,
    zoom,
    mouseControls,
    touchControls,
    gyroControls,
  ]);

  // وقتی ابعاد صفحه تغییر کنه یا محتوا زیاد بشه، effect رو ری‌سایز کن
  useEffect(() => {
    const handleResize = () => {
      if (vantaEffect) {
        vantaEffect.resize();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [vantaEffect]);

  return (
    <div
      ref={vantaRef}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        height: "auto",
        overflow: "hidden",
        ...style,
      }}
    >
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
};

export default VantaWavesBackground;
