"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

interface FuturisticLoaderProps {
  messages: string[];
  interval?: number; // Interval in milliseconds for message cycling
}

const FuturisticLoader = ({ messages, interval = 3000 }: FuturisticLoaderProps) => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, interval);
    return () => clearInterval(timer);
  }, [messages, interval]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center p-8 glassmorphism rounded-xl border border-primary/30 shadow-lg shadow-primary/20"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="mb-4"
      >
        <Loader2 className="h-16 w-16 text-primary" />
      </motion.div>
      <motion.p
        key={currentMessageIndex} // Key change to trigger re-animation on message change
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.5 }}
        className="text-lg font-semibold text-foreground text-center h-6 overflow-hidden" // Fixed height to prevent layout shift
      >
        {messages[currentMessageIndex]}
      </motion.p>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="h-1 bg-primary/50 rounded-full mt-4"
        style={{ maxWidth: "200px" }}
      />
    </motion.div>
  );
};

export default FuturisticLoader;