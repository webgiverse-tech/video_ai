import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import "@fontsource/orbitron"; // Import Orbitron font
import "@fontsource/inter"; // Import Inter font

createRoot(document.getElementById("root")!).render(<App />);