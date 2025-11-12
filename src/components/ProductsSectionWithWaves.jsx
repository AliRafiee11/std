import React, { useEffect, useRef } from "react";
import WAVES from "vanta/dist/vanta.waves.min";

const ProductsSectionWithWaves = ({
  children,
  width = "100%",
  height = "600px",
}) => {
  const vantaRef = useRef(null);

  useEffect(() => {
    const vantaEffect = WAVES({
      el: vantaRef.current,
      mouseControls: true,
      touchControls: true,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: 0x1e90ff,
      shininess: 50.0,
      waveHeight: 20.0,
      waveSpeed: 1.0,
      zoom: 0.8,
    });

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      style={{
        width,
        height,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default ProductsSectionWithWaves;
