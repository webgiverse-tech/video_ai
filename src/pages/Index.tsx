"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PlayCircle, Download, Share2, CheckCircle2, Lightbulb, Settings, Rocket, Zap, Star, Lock, Globe } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { useState, useEffect } from "react";

const videoExamples = [
  {
    id: 1,
    title: "Voyage Spatial Épique",
    thumbnail: "https://via.placeholder.com/400x225/0EA5E9/FFFFFF?text=Video+1",
    description: "Un voyage à travers des galaxies lointaines.",
  },
  {
    id: 2,
    title: "Nature Relaxante",
    thumbnail: "https://via.placeholder.com/400x225/A855F7/FFFFFF?text=Video+2",
    description: "Des paysages apaisants pour se détendre.",
  },
  {
    id: 3,
    title: "Aventure Urbaine",
    thumbnail: "https://via.placeholder.com/400x225/EC4899/FFFFFF?text=Video+3",
    description: "Explorez la ville sous un nouvel angle.",
  },
  {
    id: 4,
    title: "Futur Technologique",
    thumbnail: "https://via.placeholder.com/400x225/0EA5E9/FFFFFF?text=Video+4",
    description: "Découvrez les innovations de demain.",
  },
];

const howItWorksSteps = [
  {
    icon: Lightbulb,
    title: "Décris ton idée",
    description: "Saisis simplement ton concept de vidéo dans notre interface intuitive.",
  },
  {
    icon: Settings,
    title: "L'IA travaille pour toi",
    description: "Notre IA transforme ton texte en script, voix off et visuels vidéo.",
  },
  {
    icon: Rocket,
    title: "Reçois ta vidéo",
    description: "Visualise, télécharge et partage ta création unique en quelques minutes.",
  },
];

const features = [
  {
    icon: Zap,
    title: "Génération Ultra-Rapide",
    description: "Crée des vidéos en 30-60 secondes grâce à notre IA optimisée.",
  },
  {
    icon: Star,
    title: "Qualité Professionnelle",
    description: "Des vidéos HD 1080p avec montage automatique pour un rendu impeccable.",
  },
  {
    icon: Lightbulb, // Reusing Lightbulb, could be a different icon like Brain or Chip
    title: "IA Avancée",
    description: "Propulsé par les dernières innovations en IA générative (GPT-4, Stable Diffusion, ElevenLabs).",
  },
  {
    icon: Lock,
    title: "Sécurité & Confidentialité",
    description: "Tes données et créations sont protégées avec les meilleures pratiques de sécurité.",
  },
  {
    icon: Globe,
    title: "Multi-langues",
    description: "Génère des vidéos dans plus de 20 langues pour une portée mondiale.",
  },
  {
    icon: CheckCircle2, // Reusing CheckCircle2, could be a different icon like DollarSign
    title: "Prix Transparents",
    description: "Profite de 5 vidéos gratuites, puis choisis un abonnement adapté à tes besoins.",
  },
];

const pricingPlans = [
  {
    name: "Gratuit",
    price: "0€",
    features: [
      "5 vidéos par mois",
      "Qualité standard",
      "Watermark",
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
      "Qualité HD 1080p",
      "Sans watermark",
      "Support prioritaire",
      "Accès aux fonctionnalités avancées",
    ],
    buttonText: "Passer au Premium",
    highlight: true,
  },
];

const Index = () => {
  const [generatedVideosCount, setGeneratedVideosCount] = useState(12847);

  useEffect(() => {
    const interval = setInterval(() => {
      setGeneratedVideosCount((prevCount) => prevCount + Math.floor(Math.random() * 5) + 1);
    }, 3000); // Update every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden animated-gradient">
        <div className="absolute inset-0 bg-black opacity-30"></div> {/* Overlay for text readability */}
        <div className="relative z-10 container px-4">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg font-heading"
          >
            Transforme Tes Idées en Vidéos IA en 30 Secondes
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto"
          >
            La puissance de l'IA générative au service de ta créativité
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 100 }}
          >
            <Button asChild size="lg" className="px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 glow-button pulse-glow-button">
              <Link to="/generate">
                <PlayCircle className="mr-2 h-6 w-6" />
                Commencer Gratuitement ✨
              </Link>
            </Button>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 text-lg text-gray-300 font-semibold"
          >
            <span className="text-primary-foreground">{generatedVideosCount.toLocaleString()}</span> vidéos générées aujourd'hui
          </motion.p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-background">
        <div className="container px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-12 text-primary font-heading"
          >
            Comment ça marche ?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {howItWorksSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="text-center p-6 glassmorphism rounded-xl shadow-lg glow-effect"
              >
                <step.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Idea2Video AI? (Features Grid) Section */}
      <section className="py-16 bg-secondary/20">
        <div className="container px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-12 text-primary font-heading"
          >
            Pourquoi Idea2Video AI ?
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="p-6 glassmorphism rounded-xl shadow-lg text-center glow-effect"
              >
                <feature.icon className="h-10 w-10 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Examples Section - Renamed to "Vidéos Créées Par La Communauté" */}
      <section className="py-16 bg-background">
        <div className="container px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-12 text-primary font-heading"
          >
            Vidéos Créées Par La Communauté
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {videoExamples.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card className="glassmorphism overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 glow-effect">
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
                    <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                      <PlayCircle className="mr-2 h-4 w-4" /> Voir
                    </Button>
                    <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                      <Download className="mr-2 h-4 w-4" /> Télécharger
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section (Placeholder) */}
      <section className="py-16 bg-secondary/20">
        <div className="container px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-12 text-primary font-heading"
          >
            Ce que nos utilisateurs disent
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="p-6 glassmorphism rounded-xl shadow-lg glow-effect"
              >
                <div className="flex items-center mb-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg mr-4">
                    U{i}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Utilisateur {i}</p>
                    <p className="text-sm text-muted-foreground">Content Creator</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic mb-4">
                  "Idea2Video AI a révolutionné ma façon de créer du contenu. C'est rapide, intuitif et les résultats sont époustouflants !"
                </p>
                <div className="flex items-center text-yellow-500 text-sm">
                  {[...Array(5)].map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-current" />
                  ))}
                  <span className="ml-2 text-muted-foreground">(5/5)</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-background">
        <div className="container px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-12 text-primary font-heading"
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
                  className={`flex flex-col h-full glassmorphism ${
                    plan.highlight ? "border-primary shadow-lg shadow-primary/20" : ""
                  } glow-effect`}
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
                    <Button asChild className="w-full text-lg py-6 glow-button" variant={plan.highlight ? "default" : "secondary"}>
                      <Link to="/pricing">{plan.buttonText}</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section (Placeholder) */}
      <section className="py-16 bg-secondary/20">
        <div className="container px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-12 text-primary font-heading"
          >
            Questions Fréquentes
          </motion.h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { question: "Comment fonctionne la génération de vidéo par IA ?", answer: "Notre IA analyse votre texte, génère un script, sélectionne des visuels, crée une voix off et assemble le tout en une vidéo cohérente." },
              { question: "Quels sont les formats de vidéo supportés ?", answer: "Nous supportons actuellement les formats 16:9 (paysage), 9:16 (portrait) et 1:1 (carré)." },
              { question: "Puis-je utiliser mes propres médias ?", answer: "Cette fonctionnalité est prévue pour une future mise à jour. Actuellement, l'IA génère tous les visuels." },
              { question: "Combien de temps faut-il pour générer une vidéo ?", answer: "La plupart des vidéos sont générées en 30 à 60 secondes, selon la complexité de l'idée et la durée souhaitée." },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="glassmorphism rounded-xl p-5 glow-effect"
              >
                <h3 className="font-semibold text-lg text-foreground mb-2">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About / AI Used Section */}
      <section className="py-16 bg-background">
        <div className="container px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold text-center mb-8 text-primary font-heading"
          >
            La Magie Derrière Idea2Video AI
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12"
          >
            Idea2Video AI combine la puissance de l'intelligence artificielle pour transformer vos idées écrites en vidéos captivantes. Notre plateforme gère la génération de script, la voix off et la création visuelle automatisée, le tout orchestré via un workflow n8n pour une intégration fluide et efficace.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center items-center gap-8"
          >
            {/* Placeholder for AI logos */}
            <img src="https://via.placeholder.com/100x50/0EA5E9/FFFFFF?text=ChatGPT" alt="ChatGPT Logo" className="h-12 opacity-70 hover:opacity-100 transition-opacity duration-300" />
            <img src="https://via.placeholder.com/100x50/A855F7/FFFFFF?text=RunwayML" alt="RunwayML Logo" className="h-12 opacity-70 hover:opacity-100 transition-opacity duration-300" />
            <img src="https://via.placeholder.com/100x50/EC4899/FFFFFF?text=Pika" alt="Pika Labs Logo" className="h-12 opacity-70 hover:opacity-100 transition-opacity duration-300" />
            <img src="https://via.placeholder.com/100x50/0EA5E9/FFFFFF?text=Synthesia" alt="Synthesia Logo" className="h-12 opacity-70 hover:opacity-100 transition-opacity duration-300" />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;