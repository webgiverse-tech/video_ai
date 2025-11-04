"use client";

import React from "react";
import { motion } from "framer-motion";

const Generate = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto py-12 px-4"
    >
      <h1 className="text-4xl font-bold text-center mb-8 text-primary">Générateur de Vidéo IA</h1>
      <p className="text-center text-lg text-muted-foreground">
        Saisissez votre idée et laissez notre IA la transformer en vidéo.
      </p>
      {/* Content for video generator will go here */}
    </motion.div>
  );
};

export default Generate;