import Link from "next/link";
import { ArrowRight, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BackgroundBeams } from "../background-beams";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32">
      <BackgroundBeams />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <Badge
            variant="outline"
            className="mb-6 animate-fade-in border-accent/50 bg-accent/10 py-2 px-4 text-accent"
            style={{ animationDelay: "0.2s" }}
          >
            <Bot className="mr-2 h-4 w-4" />
            Now Powered by Gemini 2.5 Flash
          </Badge>
          
          <h1 
            className="animate-fade-in bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-4xl font-bold tracking-tighter text-transparent drop-shadow-sm md:text-7xl"
            style={{ animationDelay: "0.4s" }}
          >
            The Future of Intelligence, <br /> Unveiled
          </h1>
          
          <p 
            className="mx-auto mt-6 max-w-2xl animate-fade-in text-lg text-muted-foreground"
            style={{ animationDelay: "0.6s" }}
          >
            SynapseAI is a revolutionary platform that brings the power of next-generation AI to your fingertips. Create, innovate, and automate like never before.
          </p>

          <div 
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            style={{ animationDelay: "0.8s" }}
          >
            <Button asChild size="lg" className="button-glow animate-fade-in">
              <Link href="/chat">
                Start Chatting for Free <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="animate-fade-in">
              <Link href="/pricing">View Pricing</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
