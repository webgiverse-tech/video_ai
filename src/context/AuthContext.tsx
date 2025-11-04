"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";

interface AuthContextType {
  isAuthenticated: boolean;
  credits: number;
  login: (username: string) => void;
  logout: () => void;
  decrementCredits: () => boolean;
  user: { username: string } | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credits, setCredits] = useState(5); // 5 vidéos gratuites
  const [user, setUser] = useState<{ username: string } | null>(null);

  useEffect(() => {
    // Simulate checking local storage for a session
    const storedUser = localStorage.getItem("user");
    const storedCredits = localStorage.getItem("credits");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    if (storedCredits) {
      setCredits(parseInt(storedCredits, 10));
    }
  }, []);

  const login = (username: string) => {
    setUser({ username });
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify({ username }));
    if (!localStorage.getItem("credits")) {
      localStorage.setItem("credits", "5");
      setCredits(5);
    }
    toast.success(`Bienvenue, ${username}!`);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("user");
    toast.info("Vous avez été déconnecté.");
  };

  const decrementCredits = () => {
    if (credits > 0) {
      setCredits((prev) => {
        const newCredits = prev - 1;
        localStorage.setItem("credits", newCredits.toString());
        return newCredits;
      });
      return true;
    } else {
      toast.error("Vous n'avez plus de crédits. Veuillez passer à la version Premium.");
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        credits,
        login,
        logout,
        decrementCredits,
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};