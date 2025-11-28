import { Bell, Binary, Box, Brain, Code, Globe } from "lucide-react";
import { BentoCard, BentoGrid } from "@/components/bento-grid";

const features = [
  {
    Icon: Brain,
    name: "Context-Aware Conversations",
    description: "Our AI understands the full context of your conversation for more human-like interactions.",
    href: "/",
    cta: "Learn more",
    background: <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />,
    className: "md:col-span-2",
  },
  {
    Icon: Code,
    name: "Advanced Code Generation",
    description: "Generate complex code snippets in any language with just a few prompts.",
    href: "/",
    cta: "Learn more",
    background: <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />,
    className: "md:col-span-1",
  },
  {
    Icon: Globe,
    name: "Multilingual Support",
    description: "Communicate with SynapseAI in over 50 languages. Your global AI companion.",
    href: "/",
    cta: "Learn more",
    background: <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />,
    className: "md:col-span-1",
  },
  {
    Icon: Binary,
    name: "Custom AI Models",
    description: "Fine-tune models to fit your specific needs and workflows for unparalleled performance.",
    href: "/",
    cta: "Learn more",
    background: <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />,
    className: "md:col-span-2",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter md:text-5xl">
            Everything You Need, and More
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            SynapseAI is packed with powerful features to supercharge your productivity and creativity.
          </p>
        </div>
        <BentoGrid>
          {features.map((feature) => (
            <BentoCard key={feature.name} {...feature} />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
