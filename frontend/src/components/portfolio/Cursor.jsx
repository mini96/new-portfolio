import { useEffect, useRef, useState } from "react";

// Minimalist blend-difference cursor dot that grows over interactive elements.
export default function Cursor() {
  const dot = useRef(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e) => {
      if (dot.current) {
        dot.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      }
    };
    const over = (e) => {
      const t = e.target;
      setHovering(!!t.closest("a, button, [data-cursor]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <div
      ref={dot}
      className="cursor-dot"
      style={hovering ? { width: 34, height: 34, marginLeft: -13, marginTop: -13 } : {}}
      aria-hidden="true"
    />
  );
}
