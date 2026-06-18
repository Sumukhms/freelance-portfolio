import { 
  JetBrains_Mono, 
  Space_Grotesk, 
  Inter, 
  Playfair_Display, 
  DM_Sans, 
  Courier_Prime, 
  Sora, 
  IBM_Plex_Mono 
} from "next/font/google";
import "./globals.css";
import { TerminalOverlay } from "@/components/TerminalOverlay";
import { BootLoader } from "@/components/BootLoader";

// Dark Luxury
const jetbrains = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["300", "400", "500", "700"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

// Warm Editorial
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dmsans", subsets: ["latin"] });
const courier = Courier_Prime({ variable: "--font-courier", subsets: ["latin"], weight: ["400", "700"] });

// Vibrant Modern
const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });
const ibmPlex = IBM_Plex_Mono({ variable: "--font-ibm", subsets: ["latin"], weight: ["400", "500", "600"] });

import { AgentChatbot } from "@/components/AgentChatbot";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export const metadata = {
  title: "Sumukh M S — Full Stack Developer | Interactive Portfolio",
  description: "Explore a living software network. Projects, skills, and systems visualized as an interactive 3D architecture graph. Built by Sumukh M S.",
  keywords: ["portfolio", "Sumukh M S", "developer", "full stack", "3D", "Three.js", "React", "Next.js", "WebGL", "interactive", "network graph"],
  openGraph: {
    title: "Sumukh M S — Full Stack Developer",
    description: "A living software network. Projects and skills visualized as interactive 3D architecture.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sumukh M S — Full Stack Developer",
    description: "An interactive 3D software architecture portfolio.",
  },
};

export default function RootLayout({ children }) {
  const fontVariables = `${jetbrains.variable} ${spaceGrotesk.variable} ${inter.variable} ${playfair.variable} ${dmSans.variable} ${courier.variable} ${sora.variable} ${ibmPlex.variable}`;
  return (
    <html lang="en" className={fontVariables}>
      <body style={{ margin: 0, padding: 0, minHeight: '100vh', backgroundColor: '#0a0a0a' }}>
        <ScrollProgress />
        <BootLoader />
        <TerminalOverlay />
        <AgentChatbot />
        {children}
      </body>
    </html>
  );
}
