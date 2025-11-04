"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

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

const Pricing = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto py-12 px-4"
    >
      <h1 className="text-4xl font-bold text-center mb-4 text-primary font-heading">Nos Tarifs</h1>
      <p className="text-center text-lg text-muted-foreground mb-12">
        Choisissez le plan qui correspond le mieux à vos besoins.
      </p>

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
                <CardDescription className="text-muted-foreground">
                  <span className="text-5xl font-extrabold text-foreground">{plan.price}</span>
                  {plan.period && <span className="text-lg text-muted-foreground">{plan.period}</span>}
                </CardDescription>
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
    </motion.div>
  );
};

export default Pricing;