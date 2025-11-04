"use client";

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { LogIn, LogOut, Video, LayoutDashboard, Home, DollarSign, Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ModeToggle } from "./ModeToggle";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"; // Import Sheet components

const navItems = [
  { name: "Accueil", path: "/", icon: Home },
  { name: "Générer", path: "/generate", icon: Video, authRequired: true },
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard, authRequired: true },
  { name: "Tarifs", path: "/pricing", icon: DollarSign },
];

const Layout = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, user, logout, login } = useAuth();
  const location = useLocation();
  const [isSheetOpen, setIsSheetOpen] = useState(false); // State to manage sheet open/close

  const handleLogin = () => {
    // Simulate a login for a demo user
    login("DemoUser");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm"
      >
        <div className="container flex h-16 items-center justify-between py-4">
          <Link to="/" className="flex items-center space-x-2">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="font-bold text-xl text-primary font-heading flex items-center"
            >
              <Video className="h-6 w-6 mr-2 text-accent" /> {/* Logo Icon */}
              Video AI
            </motion.span>
            {/* Slogan removed */}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              (!item.authRequired || isAuthenticated) && (
                <motion.div
                  key={item.path}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center text-sm font-medium transition-colors hover:text-primary ${
                      location.pathname === item.path ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    <item.icon className="mr-1 h-4 w-4" />
                    {item.name}
                  </Link>
                </motion.div>
              )
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            <ModeToggle />
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{user?.username.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user?.username}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {/* Add user email if available */}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Déconnexion</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button onClick={handleLogin} variant="secondary" className="glow-button">
                  <LogIn className="mr-2 h-4 w-4" />
                  Connexion
                </Button>
              </motion.div>
            )}

            {/* Mobile Menu Trigger */}
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[250px] sm:w-[300px] glassmorphism p-6">
                <Link to="/" className="flex items-center space-x-2 mb-6" onClick={() => setIsSheetOpen(false)}>
                  <Video className="h-7 w-7 text-accent" />
                  <span className="font-bold text-2xl text-primary font-heading">Video AI</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    (!item.authRequired || isAuthenticated) && (
                      <SheetClose asChild key={item.path}>
                        <Link
                          to={item.path}
                          className={`flex items-center text-lg font-medium transition-colors hover:text-primary ${
                            location.pathname === item.path ? "text-primary" : "text-foreground"
                          }`}
                          onClick={() => setIsSheetOpen(false)}
                        >
                          <item.icon className="mr-3 h-5 w-5" />
                          {item.name}
                        </Link>
                      </SheetClose>
                    )
                  ))}
                </nav>
                <div className="mt-8 pt-4 border-t border-border/50">
                  {isAuthenticated ? (
                    <Button onClick={logout} className="w-full glow-button" variant="outline">
                      <LogOut className="mr-2 h-4 w-4" />
                      Déconnexion
                    </Button>
                  ) : (
                    <Button onClick={handleLogin} className="w-full glow-button">
                      <LogIn className="mr-2 h-4 w-4" />
                      Connexion
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>
      <main className="flex-grow">{children}</main>
      <motion.footer
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.5 }}
        className="border-t border-border/40 bg-background/80 backdrop-blur-sm py-6 text-center text-sm text-muted-foreground"
      >
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Video AI. Tous droits réservés.</p>
          <p className="mt-2">
            <a
              href="https://www.dyad.sh/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Made with Dyad
            </a>
          </p>
        </div>
      </motion.footer>
    </div>
  );
};

export default Layout;