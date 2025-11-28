import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is SynapseAI?",
    answer: "SynapseAI is a next-generation artificial intelligence platform that provides a suite of tools for developers, writers, and creators. It features a powerful, context-aware chat interface, advanced code generation, and much more.",
  },
  {
    question: "Is there a free trial or free plan?",
    answer: "Yes, we offer a free Starter plan that allows you to experience the core features of SynapseAI. You can generate up to 10,000 words per month and access our basic AI models. No credit card is required to sign up.",
  },
  {
    question: "What AI models do you use?",
    answer: "Our platform is powered by a variety of state-of-the-art models, including Google's Gemini family. Our Pro plan gives you access to the most advanced models, like Gemini 2.5 Flash, for superior performance.",
  },
  {
    question: "Can I use SynapseAI for commercial projects?",
    answer: "Absolutely. Our Pro and Enterprise plans are designed for professional and commercial use. You retain ownership of all the content you generate.",
  },
  {
    question: "How does the 'unlimited words' feature work on the Pro plan?",
    answer: "On the Pro plan, you can generate as much text as you need without worrying about monthly limits. This is subject to our fair use policy to prevent abuse and ensure high-quality service for all users.",
  },
  {
    question: "Do you offer an API?",
    answer: "Yes, API access is available on our Pro and Enterprise plans, allowing you to integrate the power of SynapseAI into your own applications and workflows.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                <AccordionTrigger className="py-6 text-lg text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
