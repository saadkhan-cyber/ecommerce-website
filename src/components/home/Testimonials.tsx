"use client";

import { Star, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Fashion Blogger",
    avatar: "SC",
    content:
      "The quality of the leather jacket I bought is absolutely incredible. It feels like it was custom-made for me. StoreFront has become my go-to for premium fashion.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Tech Enthusiast",
    avatar: "MJ",
    content:
      "These headphones are a game-changer. The noise cancellation is top-tier and the battery life is exactly as advertised. Fast shipping too!",
    rating: 5,
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Interior Designer",
    avatar: "ER",
    content:
      "I've been shopping here for months and every item exceeds expectations. The attention to detail in their product curation is unmatched.",
    rating: 5,
  },
  {
    id: 4,
    name: "James Park",
    role: "Fitness Coach",
    avatar: "JP",
    content:
      "The running shoes I ordered are the best I've ever owned. Great arch support and they look fantastic. Already recommended to all my clients.",
    rating: 5,
  },
  {
    id: 5,
    name: "Aisha Patel",
    role: "Creative Director",
    avatar: "AP",
    content:
      "From the sleek packaging to the premium quality of every product, StoreFront delivers a luxury experience at accessible prices.",
    rating: 5,
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="group relative flex-shrink-0 w-[320px] sm:w-[380px]">
      <div className="relative h-full rounded-2xl border bg-card p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10" />
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star
              key={i}
              className="h-4 w-4 fill-yellow-400 text-yellow-400"
            />
          ))}
        </div>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
          &ldquo;{testimonial.content}&rdquo;
        </p>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
            {testimonial.avatar}
          </div>
          <div>
            <p className="font-semibold text-sm">{testimonial.name}</p>
            <p className="text-xs text-muted-foreground">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <div className="flex gap-6 overflow-hidden">
      <div className="flex gap-6 animate-marquee">
        {[...testimonials, ...testimonials].map((t, i) => (
          <TestimonialCard key={`${t.id}-${i}`} testimonial={t} />
        ))}
      </div>
    </div>
  );
}
