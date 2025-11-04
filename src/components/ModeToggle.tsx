"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ModeToggle() {
  const [theme, setThemeState] = React.useState<"theme-light" | "theme-dark" | "system">(
    "system"
  );

  React.useEffect(() => {
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setThemeState(isDarkMode ? "theme-dark" : "theme-light");
  }, []);

  React.useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("theme-light", "theme-dark");
    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "theme-dark"
        : "theme-light";
      root.classList.add(systemTheme);
      root.classList.add(systemTheme === "theme-dark" ? "dark" : "light"); // Add 'dark' or 'light' class
      return;
    }
    root.classList.add(theme);
    root.classList.add(theme === "theme-dark" ? "dark" : "light"); // Add 'dark' or 'light' class
  }, [theme]);

  const setTheme = (newTheme: "theme-light" | "theme-dark" | "system") => {
    setThemeState(newTheme);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("theme-light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("theme-dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}