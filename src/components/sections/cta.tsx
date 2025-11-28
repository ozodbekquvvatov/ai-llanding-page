import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-20 md:py-32">
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="absolute top-1/2 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
         <div className="absolute top-1/2 left-1/2 -z-10 h-48 w-96 -translate-x-1/4 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl animate-glow-pulse" />
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter text-foreground md:text-5xl">
            Ready to Unleash Your Potential?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join thousands of innovators and creators on the most advanced AI platform.
            Start your journey with SynapseAI today. It's free to get started.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="button-glow">
              <Link href="/signup">
                Sign Up and Start Creating <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
