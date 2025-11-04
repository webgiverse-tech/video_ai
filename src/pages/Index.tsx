"use client";

import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PlayCircle, Download, Share2, CheckCircle2 } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const videoExamples = [
  {
    id: 1,
    title: "Voyage Spatial Épique",
    thumbnail: "https://via.placeholder.com/400x225/000000/FFFFFF?text=Video+1",
    description: "Un voyage à travers des galaxies lointaines.",
  },
  {
    id: 2,
    title: "Nature Relaxante",
    thumbnail: "https://via.placeholder.com/400x225/000000/FFFFFF?text=Video+2",
    description: "Des paysages apaisants pour se détendre.",
  },
  {
    id: 3,
    title: "Aventure Urbaine",
    thumbnail: "https://via.placeholder.com/400x225/000000/FFFFFF?text=Video+3",
    description: "Explorez la ville sous un nouvel angle.",
  },
  {
    id: 4,
    title: "Futur Technologique",
    thumbnail: "https://via.placeholder.com/400x225/000000/FFFFFF?text=Video+4",
    description: "Découvrez les innovations de demain.",
  },
];

const pricingPlans = [
  {
    name: "Gratuit",
    price: "0€",
    features: [
      "5 vidéos par mois",
      "Qualité standard",
      "Support communautaire",
    ],
    buttonText: "Commencer Gratuitement",
    highlight: false,
  },
  {
    name: "Premium",
    price: "29€",
    period: "/mois",
    features: [
      "Vidéos illimitées",
      "Qualité HD",
      "Support prioritaire",
      "Accès aux fonctionnalités avancées",
    ],
    buttonText: "Passer au Premium",
    highlight: true,
  },
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center text-center overflow-hidden animated-gradient">
        <div className="absolute inset-0 bg-black opacity-30"></div> {/* Overlay for text readability */}
        <div className="relative z-10 container px-4">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg"
          >
            Transformez vos idées en vidéos IA en quelques secondes
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto"
          >
            Donnez vie à votre imagination avec la puissance de l'intelligence artificielle.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
          >
            <Button asChild size="lg" className="px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300">
              <Link to="/generate">
                <PlayCircle className="mr-2 h-6 w-6" />
                Générer ma première vidéo
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Video Examples Section */}
      <section className="py-16 bg-background">
        <div className="container px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-12 text-primary"
          >
            Des exemples qui inspirent
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {videoExamples.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card className="bg-card/60 backdrop-blur-md border-border/30 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <AspectRatio ratio={16 / 9}>
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="object-cover w-full h-full"
                    />
                  </AspectRatio>
                  <CardHeader>
                    <CardTitle className="text-xl">{video.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{video.description}</p>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="ghost" size="sm">
                      <PlayCircle className="mr-2 h-4 w-4" /> Voir
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="mr-2 h-4 w-4" /> Télécharger
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="mr-2 h-4 w-4" /> Partager
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-secondary/20">
        <div className="container px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-12 text-primary"
          >
            Des plans adaptés à vos besoins
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.1, type: "spring", stiffness: 100 }}
                className="h-full"
              >
                <Card
                  className={`flex flex-col h-full bg-card/60 backdrop-blur-md border-border/30 ${
                    plan.highlight ? "border-primary shadow-lg shadow-primary/20" : ""
                  }`}
                >
                  <CardHeader className="text-center pb-6">
                    <CardTitle className="text-3xl font-bold text-primary mb-2">{plan.name}</CardTitle>
                    <p className="text-muted-foreground">
                      <span className="text-5xl font-extrabold text-foreground">{plan.price}</span>
                      {plan.period && <span className="text-lg text-muted-foreground">{plan.period}</span>}
                    </p>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-muted-foreground">
                          <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="pt-6">
                    <Button asChild className="w-full text-lg py-6" variant={plan.highlight ? "default" : "secondary"}>
                      <Link to="/pricing">{plan.buttonText}</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;