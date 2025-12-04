"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useEffect, useRef, useState } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export const AnimatedSection = ({
  children,
  delay = 0,
  className = "",
}: AnimatedSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const isInView = useInView(ref, { once: true, amount: 0.1, margin: "0px" });

  useEffect(() => {
    // Check on mount if element is already in viewport
    const checkViewport = () => {
      if (ref.current && !shouldAnimate) {
        const rect = ref.current.getBoundingClientRect();
        const windowHeight =
          window.innerHeight || document.documentElement.clientHeight;
        const isVisible = rect.top < windowHeight && rect.bottom > 0;

        if (isVisible) {
          setShouldAnimate(true);
        }
      }
    };

    // Check immediately
    checkViewport();

    // Also check after a short delay to catch any timing issues
    const timer = setTimeout(checkViewport, 100);

    return () => clearTimeout(timer);
  }, [shouldAnimate]);

  // Use either isInView (from scroll) or shouldAnimate (from mount check)
  const animate = isInView || shouldAnimate;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={animate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
