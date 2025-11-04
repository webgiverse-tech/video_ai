"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Video, History, Download, PlayCircle } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { toast } from "sonner";

interface VideoHistoryItem {
  id: string;
  idea: string;
  title: string;
  videoUrl: string;
  timestamp: number;
}

const Dashboard = () => {
  const { user, credits } = useAuth();
  const [videoHistory, setVideoHistory] = useState<VideoHistoryItem[]>([]);

  useEffect(() => {
    const storedHistory = localStorage.getItem("videoHistory");
    if (storedHistory) {
      setVideoHistory(JSON.parse(storedHistory));
    }
  }, []);

  const handleDownloadVideo = (videoUrl: string, videoTitle: string) => {
    const link = document.createElement("a");
    link.href = videoUrl;
    link.download = videoTitle ? `${videoTitle.replace(/\s/g, "_")}.mp4` : "ai_video.mp4";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.info("Téléchargement de la vidéo...");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto py-12 px-4 font-sans"
    >
      <h1 className="text-4xl font-bold text-center mb-8 text-primary">
        Bienvenue sur votre Dashboard, {user?.username || "Utilisateur"}!
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Card className="bg-card/60 backdrop-blur-md border-border/30 glow-effect">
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
        <Card className="bg-card/60 backdrop-blur-md border-border/30 glow-effect">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vidéos Générées</CardTitle>
            <History className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{videoHistory.length}</div>
            <p className="text-xs text-muted-foreground">
              Total de vidéos créées
            </p>
          </CardContent>
        </Card>
        {/* Placeholder for other stats */}
        <Card className="bg-card/60 backdrop-blur-md border-border/30 glow-effect">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Prochainement</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">...</div>
            <p className="text-xs text-muted-foreground">
              Plus de statistiques à venir
            </p>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-3xl font-bold text-center mt-12 mb-6 text-primary">Historique des Vidéos</h2>
      {videoHistory.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {videoHistory.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-card/60 backdrop-blur-md border-border/30 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col glow-effect">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg font-semibold text-foreground">{item.title}</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {new Date(item.timestamp).toLocaleDateString()}
                  </p>
                </CardHeader>
                <CardContent className="flex-grow">
                  <AspectRatio ratio={16 / 9} className="bg-black rounded-md overflow-hidden border border-border/50 mb-3">
                    <video controls src={item.videoUrl} className="w-full h-full object-contain" />
                  </AspectRatio>
                  <p className="text-sm text-muted-foreground line-clamp-2">{item.idea}</p>
                </CardContent>
                <CardFooter className="pt-4 flex flex-col gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDownloadVideo(item.videoUrl, item.title)}
                    className="w-full text-primary hover:bg-primary/10 glow-button"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Télécharger
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="w-full border-primary text-primary hover:bg-primary/10 glow-button"
                  >
                    <Link to="/generate">
                      <PlayCircle className="mr-2 h-4 w-4" />
                      Modifier
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground mb-8">
          Aucune vidéo générée pour l'instant. <Link to="/generate" className="text-primary hover:underline">Commencez à créer !</Link>
        </p>
      )}
    </motion.div>
  );
};

export default Dashboard;