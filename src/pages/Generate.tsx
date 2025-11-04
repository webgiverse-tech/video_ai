"use client";

import React, { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { Download, RefreshCcw, Lightbulb, Video as VideoIcon, Loader2, Share2 } from "lucide-react";
import FuturisticLoader from "@/components/FuturisticLoader";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface VideoHistoryItem {
  id: string;
  idea: string;
  title: string;
  videoUrl: string;
  timestamp: number;
}

const WEBHOOK_URL = "https://n8n-project-ivc9.onrender.com/webhook-test/video_ai";

const exampleIdeas = [
  "Une vidéo motivante sur la persévérance avec un ton futuriste et des visuels de cyborgs.",
  "Un court métrage sur l'exploration spatiale, avec une musique épique et des paysages extraterrestres.",
  "Une publicité pour une boisson énergisante, montrant des athlètes réalisant des exploits impossibles.",
  "Une vidéo éducative expliquant le concept de la relativité, avec des animations claires et concises.",
];

const Generate = () => {
  const { isAuthenticated, credits, decrementCredits, login } = useAuth();
  const [idea, setIdea] = useState<string>("");
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [videoHistory, setVideoHistory] = useState<VideoHistoryItem[]>([]);

  useEffect(() => {
    const storedHistory = localStorage.getItem("videoHistory");
    if (storedHistory) {
      setVideoHistory(JSON.parse(storedHistory));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("videoHistory", JSON.stringify(videoHistory));
  }, [videoHistory]);

  const handleGenerateVideo = useCallback(async () => {
    if (!isAuthenticated) {
      toast.error("Veuillez vous connecter pour générer une vidéo.");
      // Simulate login for demo purposes if not authenticated
      login("DemoUser");
      return;
    }

    if (!idea.trim()) {
      toast.error("Veuillez décrire votre idée de vidéo.");
      return;
    }

    if (!decrementCredits()) {
      // decrementCredits already shows a toast error
      return;
    }

    setIsLoading(true);
    setError(null);
    setVideoUrl(null);
    setVideoTitle(null);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ idea }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Webhook response:", data);

      if (data.videoUrl) {
        setVideoUrl(data.videoUrl);
        setVideoTitle(data.title || "Vidéo Générée par IA");
        const newVideo: VideoHistoryItem = {
          id: Date.now().toString(),
          idea,
          title: data.title || "Vidéo Générée par IA",
          videoUrl: data.videoUrl,
          timestamp: Date.now(),
        };
        setVideoHistory((prev) => [newVideo, ...prev]);
        toast.success("Votre vidéo a été générée avec succès !");
      } else {
        throw new Error("La réponse du webhook ne contient pas d'URL vidéo.");
      }
    } catch (err) {
      console.error("Erreur lors de la génération de la vidéo:", err);
      setError("Erreur : impossible de générer la vidéo. Réessaie dans un instant.");
      toast.error("Erreur lors de la génération de la vidéo.");
    } finally {
      setIsLoading(false);
    }
  }, [idea, isAuthenticated, decrementCredits, login]);

  const handleDownloadVideo = useCallback(() => {
    if (videoUrl) {
      const link = document.createElement("a");
      link.href = videoUrl;
      link.download = videoTitle ? `${videoTitle.replace(/\s/g, "_")}.mp4` : "ai_video.mp4";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.info("Téléchargement de la vidéo...");
    }
  }, [videoUrl, videoTitle]);

  const handleNewIdea = useCallback(() => {
    setIdea("");
    setVideoUrl(null);
    setVideoTitle(null);
    setError(null);
    setIsLoading(false);
  }, []);

  const handleExampleClick = useCallback((example: string) => {
    setIdea(example);
    toast.info("Idée d'exemple chargée !");
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto py-12 px-4 min-h-[calc(100vh-160px)] flex flex-col items-center font-sans"
    >
      <h1 className="text-4xl font-bold text-center mb-4 text-primary">Générateur de Vidéo IA</h1>
      <p className="text-center text-lg text-muted-foreground mb-8 max-w-2xl">
        Saisissez votre idée et laissez notre IA la transformer en une vidéo unique.
      </p>

      <Card className="w-full max-w-3xl bg-card/60 backdrop-blur-lg border border-primary/30 shadow-lg shadow-primary/20 p-6 mb-8 glow-effect">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl font-semibold text-foreground">Votre Idée de Vidéo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Décris ton idée de vidéo (ex: une bande-annonce inspirante sur le futur de l’humanité, ton dramatique, style Blade Runner...)"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            rows={6}
            className="w-full bg-input/50 border-border/50 focus:border-primary focus:ring-primary text-foreground placeholder:text-muted-foreground resize-y min-h-[120px] transition-all duration-300 glow-effect"
            disabled={isLoading}
          />
          <div className="flex flex-wrap gap-2 justify-center">
            {exampleIdeas.map((example, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handleExampleClick(example)}
                disabled={isLoading}
                className="bg-secondary/50 border-secondary/50 hover:bg-secondary/70 text-muted-foreground hover:text-foreground transition-all duration-200 glow-button"
              >
                <Lightbulb className="h-4 w-4 mr-2" />
                Exemple {index + 1}
              </Button>
            ))}
          </div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={handleGenerateVideo}
              className="w-full text-lg py-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30 transition-all duration-300 glow-button"
              disabled={isLoading || !idea.trim()}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Génération en cours...
                </>
              ) : (
                <>
                  <VideoIcon className="mr-2 h-5 w-5" />
                  Générer ma vidéo
                </>
              )}
            </Button>
          </motion.div>
        </CardContent>
      </Card>

      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mt-8"
          >
            <FuturisticLoader message="Génération de ta vidéo IA en cours..." />
          </motion.div>
        )}

        {error && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mt-8 w-full max-w-3xl"
          >
            <Alert variant="destructive" className="bg-destructive/20 border-destructive/50 text-destructive-foreground glow-effect">
              <AlertTitle>Erreur de Génération</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </motion.div>
        )}

        {videoUrl && !isLoading && !error && (
          <motion.div
            key="video-result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mt-8 w-full max-w-3xl"
          >
            <Card className="bg-card/60 backdrop-blur-lg border border-primary/30 shadow-lg shadow-primary/20 p-6 glow-effect">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-semibold text-foreground text-center">
                  {videoTitle || "Votre Vidéo Générée"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <AspectRatio ratio={16 / 9} className="bg-black rounded-lg overflow-hidden border border-border/50">
                  <video controls src={videoUrl} className="w-full h-full object-contain" />
                </AspectRatio>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={handleDownloadVideo}
                    className="flex-1 text-lg py-6 bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-md shadow-secondary/20 transition-all duration-300 glow-button"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Télécharger la vidéo
                  </Button>
                  {/* Share button simplified for now */}
                  {/* <Button
                    variant="outline"
                    className="flex-1 text-lg py-6 border-primary text-primary hover:bg-primary/10 shadow-md shadow-primary/10 transition-all duration-300 glow-button"
                  >
                    <Share2 className="mr-2 h-5 w-5" />
                    Partager
                  </Button> */}
                  <Button
                    onClick={handleNewIdea}
                    variant="outline"
                    className="flex-1 text-lg py-6 border-primary text-primary hover:bg-primary/10 shadow-md shadow-primary/10 transition-all duration-300 glow-button"
                  >
                    <RefreshCcw className="mr-2 h-5 w-5" />
                    Nouvelle idée
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {videoHistory.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 w-full max-w-5xl"
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-primary">Historique des Vidéos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    <AspectRatio ratio={16 / 9} className="bg-black rounded-md overflow-hidden border border-border/50">
                      <video controls src={item.videoUrl} className="w-full h-full object-contain" />
                    </AspectRatio>
                    <p className="text-sm text-muted-foreground line-clamp-2 mt-3">{item.idea}</p>
                  </CardContent>
                  <CardFooter className="pt-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setVideoUrl(item.videoUrl);
                        setVideoTitle(item.title);
                        setIdea(item.idea);
                        setError(null);
                        setIsLoading(false);
                        toast.info("Vidéo chargée depuis l'historique.");
                      }}
                      className="w-full text-primary hover:bg-primary/10 glow-button"
                    >
                      <VideoIcon className="mr-2 h-4 w-4" />
                      Voir / Modifier
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Generate;