"use client";

import React from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const FuturisticLoader = ({ message }: { message: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center p-8 bg-card/70 backdrop-blur-lg rounded-xl border border-primary/30 shadow-lg shadow-primary/20"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="mb-4"
      >
        <Loader2 className="h-16 w-16 text-primary" />
      </motion.div>
      <p className="text-lg font-semibold text-foreground text-center">
        {message}
      </p>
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