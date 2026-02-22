import React from "react";
import { motion } from "framer-motion";

function Checkmark() {
  const size = 100;
  const strokeWidth = 6;
  const orangeColor = "#F9822F";

  const circleRadius = (size - strokeWidth) / 2;
  const fullCircumference = 2 * Math.PI * circleRadius;
  const incompleteOffset = fullCircumference * 0.1;

  return (
    <div
      className="
    absolute
    -top-29 md:-top-30
    left-1/2 -translate-x-1/2
    z-50
  "
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={circleRadius}
          stroke={orangeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={fullCircumference}
          initial={{ strokeDashoffset: fullCircumference }}
          animate={{ strokeDashoffset: incompleteOffset }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 15,
            duration: 0.6,
          }}
        />

        <motion.path
          d={`
            M ${size * 0.3} ${size * 0.55}
            L ${size * 0.45} ${size * 0.7}
            L ${size * 0.72} ${size * 0.42}
          `}
          stroke={orangeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          strokeDasharray={100}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            default: { duration: 0.4, ease: "easeInOut", delay: 0.5 },
            pathLength: {
              type: "spring",
              stiffness: 400,
              damping: 30,
              delay: 0.5,
            },
          }}
        />
      </svg>
    </div>
  );
}

export default Checkmark;
