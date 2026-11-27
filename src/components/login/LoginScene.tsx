"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { Landmark } from "lucide-react";

import LoginCard from "./LoginCard";

export default function LoginScene() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth movement
  const x = useSpring(mouseX, {
    stiffness: 70,
    damping: 20,
    mass: 0.5,
  });

  const y = useSpring(mouseY, {
    stiffness: 70,
    damping: 20,
    mass: 0.5,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();

    const moveX = (event.clientX - left) / width - 0.5;
    const moveY = (event.clientY - top) / height - 0.5;

    mouseX.set(-moveX * 25);
    mouseY.set(-moveY * 25);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <main
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#061d35] px-4 py-10"
    >
      {/* Background image */}
      <motion.div
        className="pointer-events-none absolute -inset-8 scale-110 bg-cover bg-center"
        style={{
          x,
          y,
          backgroundImage: "url('/login/academy-background.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      />

      {/* Dark overlay */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#061d35]/95 via-[#061d35]/80 to-[#061d35]/90" />

      {/* Gold light effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-125 w-125 rounded-full bg-[#c9a45c]/10 blur-[130px]" />

        <div className="absolute -bottom-40 -right-40 h-125 w-125 rounded-full bg-blue-500/10 blur-[130px]" />
      </div>

      {/* Decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      {/* Login content */}
      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-262.5"
      >
        <LoginCard />
      </motion.div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 h-0.75 w-full bg-linear-to-r from-transparent via-[#c9a45c] to-transparent" />

      {/* Footer */}
      <div className="absolute bottom-5 flex items-center gap-2 text-xs text-white/50">
        <Landmark size={14} />
        <span>Академия государственного управления</span>
      </div>
    </main>
  );
}
