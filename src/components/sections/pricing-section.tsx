"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const pricingTiers = [
  {
    name: "Starter",
    price: {
      monthly: "$0",
      yearly: "$0",
    },
    description: "For individuals getting started with AI.",
    features: [
      "10,000 words per month",
      "Basic AI Models",
      "Limited conversation history",
      "Community support",
    ],
    cta: "Start for Free",
    isRecommended: false,
  },
  {
    name: "Pro",
    price: {
      monthly: "$29",
      yearly: "$290",
    },
    description: "For professionals and teams pushing the boundaries.",
    features: [
      "Unlimited words",
      "Advanced AI Models (Gemini 2.5)",
      "Unlimited conversation history",
      "Priority support",
      "API Access",
    ],
    cta: "Get Started",
    isRecommended: true,
  },
  {
    name: "Enterprise",
    price: {
      monthly: "Custom",
      yearly: "Custom",
    },
    description: "For organizations requiring tailored solutions.",
    features: [
      "Everything in Pro",
      "Custom AI Models",
      "Dedicated infrastructure",
      "24/7/365 support",
      "SAML/SSO",
    ],
    cta: "Contact Sales",
    isRecommended: false,
  },
];

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter md:text-5xl">
            Find the Perfect Plan
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start for free, then scale as you grow. No hidden fees.
          </p>
        </div>

        <div className="mb-12 flex items-center justify-center gap-4">
          <Label htmlFor="billing-cycle">Monthly</Label>
          <Switch
            id="billing-cycle"
            checked={isYearly}
            onCheckedChange={setIsYearly}
            aria-label="Toggle billing cycle"
          />
          <Label htmlFor="billing-cycle">Yearly (Save 2 months)</Label>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.name}
              className={cn(
                "flex flex-col transition-all duration-300",
                tier.isRecommended ? "border-primary scale-105 shadow-lg shadow-primary/20" : "border-border"
              )}
            >
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-6">
                  <span className="text-4xl font-extrabold">
                    {isYearly ? tier.price.yearly : tier.price.monthly}
                  </span>
                  {tier.name !== "Enterprise" && (
                    <span className="text-muted-foreground">
                      {tier.name === "Starter" ? "" : isYearly ? " / year" : " / month"}
                    </span>
                  )}
                </div>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="mr-3 h-5 w-5 text-accent" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  className={cn("w-full", tier.isRecommended && "button-glow")}
                  variant={tier.isRecommended ? "default" : "outline"}
                >
                  <Link href="/signup">{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
