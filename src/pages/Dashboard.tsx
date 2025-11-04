"use client";

import React from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Video } from "lucide-react";

const Dashboard = () => {
  const { user, credits } = useAuth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto py-12 px-4"
    >
      <h1 className="text-4xl font-bold text-center mb-8 text-primary">
        Bienvenue sur votre Dashboard, {user?.username || "Utilisateur"}!
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-card/60 backdrop-blur-md border-border/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Crédits Restants</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{credits}</div>
            <p className="text-xs text-muted-foreground">
              Vidéos gratuites restantes
            </p>
          </CardContent>
        </Card>
        {/* Placeholder for other stats */}
        <Card className="bg-card/60 backdrop-blur-md border-border/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vidéos Générées</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div> {/* Placeholder */}
            <p className="text-xs text-muted-foreground">
              Total de vidéos créées
            </p>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-3xl font-bold text-center mt-12 mb-6 text-primary">Historique des Vidéos</h2>
      <p className="text-center text-muted-foreground mb-8">
        Votre historique de vidéos générées apparaîtra ici.
      </p>
      {/* Video history grid will go here */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Placeholder for generated videos */}
        <Card className="bg-card/60 backdrop-blur-md border-border/30 flex items-center justify-center h-48 text-muted-foreground">
          Aucune vidéo générée pour l'instant.
        </Card>
      </div>
    </motion.div>
  );
};

export default Dashboard;