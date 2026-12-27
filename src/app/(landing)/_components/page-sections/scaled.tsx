import { useEffect, useRef, useState } from 'react';

/** Lays its children out at `width`, then scales them to fit. */
export const Scaled = ({
  width,
  children,
}: {
  width: number;
  children: React.ReactNode;
}) => {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ scale: 0, height: 0 });

  useEffect(() => {
    const measure = () => {
      if (!outer.current || !inner.current) return;
      const scale = outer.current.clientWidth / width;
      setBox({ scale, height: inner.current.offsetHeight * scale });
    };
    const observer = new ResizeObserver(measure);
    if (outer.current) observer.observe(outer.current);
    if (inner.current) observer.observe(inner.current);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={outer} className="relative overflow-hidden" style={{ height: box.height || undefined }}>
      <div
        ref={inner}
        className="absolute left-0 top-0 origin-top-left"
        style={{ width, transform: `scale(${box.scale})` }}
      >
        {children}
      </div>
    </div>
  );
};
