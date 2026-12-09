
import { useEffect, useRef } from "react";

function CursorWave() {
  const lightRef = useRef(null);

  useEffect(() => {
    const handlePointerMove = (event) => {
      if (!lightRef.current) return;

      lightRef.current.style.left = `${event.clientX}px`;
      lightRef.current.style.top = `${event.clientY}px`;
      lightRef.current.style.opacity = "1";
    };

    const handlePointerLeave = () => {
      if (lightRef.current) {
        lightRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return <div className="global-cursor-light" ref={lightRef}></div>;
}

export default CursorWave;
