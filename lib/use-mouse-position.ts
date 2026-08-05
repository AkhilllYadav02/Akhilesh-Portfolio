"use client";

import { useEffect, useState } from "react";

export function useMousePosition() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [windowCenter, setWindowCenter] = useState({ cx: 0, cy: 0 });

  useEffect(() => {
    // Only run on client
    if (typeof window === "undefined") return;

    setWindowCenter({
      cx: window.innerWidth / 2,
      cy: window.innerHeight / 2,
    });

    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    };

    const handleResize = () => {
      setWindowCenter({
        cx: window.innerWidth / 2,
        cy: window.innerHeight / 2,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return { 
    x: mousePosition.x, 
    y: mousePosition.y,
    // Calculate normalized offset from center (-1 to 1)
    normalizedX: windowCenter.cx ? (mousePosition.x - windowCenter.cx) / windowCenter.cx : 0,
    normalizedY: windowCenter.cy ? (mousePosition.y - windowCenter.cy) / windowCenter.cy : 0
  };
}
