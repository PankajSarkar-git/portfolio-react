import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import styles from "./CustomCursor.module.scss";

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    // Only enable on non-touch devices with fine pointers
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Set initial center transform
    gsap.set([dot, ring], {
      xPercent: -50,
      yPercent: -50,
      opacity: 0,
    });

    // High performance gsap.quickTo setters
    const setDotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3" });
    const setDotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3" });

    const setRingX = gsap.quickTo(ring, "x", {
      duration: 0.35,
      ease: "power2.out",
    });
    const setRingY = gsap.quickTo(ring, "y", {
      duration: 0.35,
      ease: "power2.out",
    });

    let hasRevealed = false;

    const onMouseMove = (e) => {
      if (!hasRevealed) {
        hasRevealed = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
      }

      setDotX(e.clientX);
      setDotY(e.clientY);
      setRingX(e.clientX);
      setRingY(e.clientY);
    };

    const interactiveSelectors =
      'a, button, input, textarea, select, [role="button"], label, .card, [data-cursor-hover]';

    const onMouseOver = (e) => {
      const target = e.target;
      if (target && target.closest && target.closest(interactiveSelectors)) {
        setIsHovered(true);
        gsap.to(ring, {
          scale: 1.5,
          duration: 0.25,
          ease: "power2.out",
          overwrite: "auto",
        });
        gsap.to(dot, {
          scale: 0.6,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const onMouseOut = (e) => {
      const target = e.target;
      if (target && target.closest && target.closest(interactiveSelectors)) {
        // Check if leaving to another interactive element
        const related = e.relatedTarget;
        if (!related || !related.closest || !related.closest(interactiveSelectors)) {
          setIsHovered(false);
          gsap.to(ring, {
            scale: 1,
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
          });
          gsap.to(dot, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      }
    };

    const onMouseDown = () => {
      setIsClicking(true);
      gsap.to(ring, {
        scale: 0.85,
        duration: 0.12,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(dot, {
        scale: 1.25,
        duration: 0.12,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onMouseUp = () => {
      setIsClicking(false);
      gsap.to(ring, {
        scale: isHovered ? 1.5 : 1,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(dot, {
        scale: isHovered ? 0.6 : 1,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const onMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.25 });
    };

    const onMouseEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseout", onMouseOut, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave, { passive: true });
    document.addEventListener("mouseenter", onMouseEnter, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [isHovered]);

  return (
    <div className={styles.cursorContainer} aria-hidden="true">
      <div
        ref={ringRef}
        className={`
          ${styles.cursorRing}
          ${isHovered ? styles.hovered : ""}
          ${isClicking ? styles.clicking : ""}
        `}
      />
      <div ref={dotRef} className={styles.cursorDot} />
    </div>
  );
};

export default CustomCursor;
