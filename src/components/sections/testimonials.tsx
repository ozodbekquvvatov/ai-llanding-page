import Image from "next/image";
import { Star } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Sarah L.",
    role: "Lead Developer, TechCorp",
    quote: "SynapseAI has completely transformed our workflow. The context-aware chat is scarily good and has cut down our research time by half.",
    avatarId: "avatar-1",
    rating: 5,
  },
  {
    name: "Mike P.",
    role: "Founder, Innovate startups",
    quote: "As a startup founder, speed is everything. SynapseAI's code generation is faster and more accurate than any other tool I've used. A total game-changer.",
    avatarId: "avatar-2",
    rating: 5,
  },
  {
    name: "Jennifer H.",
    role: "Content Strategist",
    quote: "I use SynapseAI for everything from brainstorming blog posts to drafting marketing copy. The creativity of the AI is astounding.",
    avatarId: "avatar-3",
    rating: 5,
  },
  {
    name: "David C.",
    role: "Data Scientist",
    quote: "The ability to upload datasets and have the AI analyze them is incredibly powerful. It's like having a junior data scientist on call 24/7.",
    avatarId: "avatar-4",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter md:text-5xl">
            Loved by Professionals Worldwide
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our users are saying.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="mx-auto w-full max-w-xs sm:max-w-xl md:max-w-3xl lg:max-w-5xl"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const avatar = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full bg-card/80 backdrop-blur-sm">
                      <CardContent className="flex h-full flex-col justify-between p-6">
                        <div>
                          <div className="mb-4 flex">
                            {Array(testimonial.rating).fill(0).map((_, i) => (
                                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                            ))}
                          </div>
                          <p className="text-foreground">"{testimonial.quote}"</p>
                        </div>
                        <div className="mt-6 flex items-center gap-4">
                          {avatar && (
                             <Image
                                src={avatar.imageUrl}
                                alt={avatar.description}
                                width={48}
                                height={48}
                                data-ai-hint={avatar.imageHint}
                                className="h-12 w-12 rounded-full object-cover"
                             />
                          )}
                          <div>
                            <p className="font-semibold text-foreground">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              )
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
