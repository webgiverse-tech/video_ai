"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Settings2, Clock, Mic, Music, Monitor, Languages } from "lucide-react";

interface AdvancedOptionsProps {
  options: {
    duration: number;
    style: string;
    voiceover: boolean;
    voice_type: string;
    music: boolean;
    music_mood: string;
    format: string;
    language: string;
  };
  setOptions: React.Dispatch<React.SetStateAction<AdvancedOptionsProps['options']>>;
  isLoading: boolean;
}

const AdvancedOptions: React.FC<AdvancedOptionsProps> = ({ options, setOptions, isLoading }) => {
  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="item-1" className="border-b border-border/50">
        <AccordionTrigger className="text-lg font-semibold text-foreground hover:no-underline">
          <Settings2 className="mr-2 h-5 w-5 text-accent" /> Options Avancées
        </AccordionTrigger>
        <AccordionContent className="p-4 space-y-6">
          {/* Video Style */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <Label htmlFor="style" className="flex items-center text-muted-foreground">
              <Monitor className="mr-2 h-4 w-4" /> Style Vidéo
            </Label>
            <Select
              value={options.style}
              onValueChange={(value) => setOptions((prev) => ({ ...prev, style: value }))}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full bg-input/50 border-border/50 focus:ring-primary focus:border-primary glow-effect">
                <SelectValue placeholder="Sélectionner un style" />
              </SelectTrigger>
              <SelectContent className="glassmorphism">
                <SelectItem value="cinematic">Cinématique</SelectItem>
                <SelectItem value="animated">Animé</SelectItem>
                <SelectItem value="documentary">Documentaire</SelectItem>
                <SelectItem value="commercial">Publicitaire</SelectItem>
                <SelectItem value="educational">Éducatif</SelectItem>
                <SelectItem value="futuristic">Futuriste</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Duration Slider */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <Label htmlFor="duration" className="flex items-center text-muted-foreground">
              <Clock className="mr-2 h-4 w-4" /> Durée (secondes)
            </Label>
            <div className="flex items-center space-x-4">
              <Slider
                id="duration"
                min={15}
                max={180}
                step={5}
                value={[options.duration]}
                onValueChange={(value) => setOptions((prev) => ({ ...prev, duration: value[0] }))}
                className="w-full [&>span:first-child]:h-2 [&>span:first-child]:bg-primary/30 [&>span:first-child>span]:bg-primary glow-effect"
                disabled={isLoading}
              />
              <span className="w-12 text-right text-foreground font-semibold">
                {options.duration}s
              </span>
            </div>
          </div>

          {/* Voice-over Toggle and Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <Label htmlFor="voiceover" className="flex items-center text-muted-foreground">
              <Mic className="mr-2 h-4 w-4" /> Voix-off
            </Label>
            <div className="flex items-center space-x-4">
              <Switch
                id="voiceover"
                checked={options.voiceover}
                onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, voiceover: checked }))}
                disabled={isLoading}
                className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-secondary glow-effect"
              />
              {options.voiceover && (
                <RadioGroup
                  value={options.voice_type}
                  onValueChange={(value) => setOptions((prev) => ({ ...prev, voice_type: value }))}
                  className="flex space-x-4"
                  disabled={isLoading}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" className="border-primary text-primary" />
                    <Label htmlFor="female" className="text-muted-foreground">Féminine</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" className="border-primary text-primary" />
                    <Label htmlFor="male" className="text-muted-foreground">Masculine</Label>
                  </div>
                </RadioGroup>
              )}
            </div>
          </div>

          {/* Music Toggle and Mood */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <Label htmlFor="music" className="flex items-center text-muted-foreground">
              <Music className="mr-2 h-4 w-4" /> Musique de fond
            </Label>
            <div className="flex items-center space-x-4">
              <Switch
                id="music"
                checked={options.music}
                onCheckedChange={(checked) => setOptions((prev) => ({ ...prev, music: checked }))}
                disabled={isLoading}
                className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-secondary glow-effect"
              />
              {options.music && (
                <Select
                  value={options.music_mood}
                  onValueChange={(value) => setOptions((prev) => ({ ...prev, music_mood: value }))}
                  disabled={isLoading}
                >
                  <SelectTrigger className="w-[180px] bg-input/50 border-border/50 focus:ring-primary focus:border-primary glow-effect">
                    <SelectValue placeholder="Mood musical" />
                  </SelectTrigger>
                  <SelectContent className="glassmorphism">
                    <SelectItem value="epic">Épique</SelectItem>
                    <SelectItem value="calm">Calme</SelectItem>
                    <SelectItem value="energetic">Énergique</SelectItem>
                    <SelectItem value="corporate">Corporate</SelectItem>
                    <SelectItem value="futuristic">Futuriste</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>

          {/* Format Selector */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <Label htmlFor="format" className="flex items-center text-muted-foreground">
              <Monitor className="mr-2 h-4 w-4" /> Format
            </Label>
            <Select
              value={options.format}
              onValueChange={(value) => setOptions((prev) => ({ ...prev, format: value }))}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full bg-input/50 border-border/50 focus:ring-primary focus:border-primary glow-effect">
                <SelectValue placeholder="Sélectionner un format" />
              </SelectTrigger>
              <SelectContent className="glassmorphism">
                <SelectItem value="16:9">16:9 (Paysage)</SelectItem>
                <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
                <SelectItem value="1:1">1:1 (Carré)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Language Selector */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <Label htmlFor="language" className="flex items-center text-muted-foreground">
              <Languages className="mr-2 h-4 w-4" /> Langue
            </Label>
            <Select
              value={options.language}
              onValueChange={(value) => setOptions((prev) => ({ ...prev, language: value }))}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full bg-input/50 border-border/50 focus:ring-primary focus:border-primary glow-effect">
                <SelectValue placeholder="Sélectionner une langue" />
              </SelectTrigger>
              <SelectContent className="glassmorphism">
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="de">Deutsch</SelectItem>
                <SelectItem value="it">Italiano</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default AdvancedOptions;