"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(true); // default true until we confirm pointer device

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 30 });
  const springY = useSpring(y, { stiffness: 500, damping: 30 });
  const trailX = useSpring(x, { stiffness: 100, damping: 20 });
  const trailY = useSpring(y, { stiffness: 100, damping: 20 });

  useEffect(() => {
    // Only show cursor on pointer (mouse) devices, not touch
    const mq = window.matchMedia("(pointer: fine)");
    setIsTouch(!mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsTouch(!e.matches);
    mq.addEventListener("change", onChange);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    const onEnter = (e: MouseEvent) => {
      if ((e.target as Element).closest("a, button, [data-cursor-hover]")) setHovering(true);
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as Element).closest("a, button, [data-cursor-hover]")) setHovering(false);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onOut);

    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onOut);
    };
  }, [x, y]);

  // Don't render on touch devices or if cursor hasn't entered yet
  if (isTouch || !visible) return null;

  return (
    <>
      {/* Trail ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-violet-500/40 pointer-events-none z-[9998]"
        style={{ x: trailX, y: trailY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovering ? 2 : clicking ? 0.5 : 1, opacity: hovering ? 0.8 : 0.4 }}
        transition={{ duration: 0.15 }}
      />
      {/* Main dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-violet-400 pointer-events-none z-[9999]"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: clicking ? 0.5 : 1 }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
}
