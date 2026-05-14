"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    quote: "We used it for the first time during a real incident when our head-office phone lines went down. Crises Control helped us communicate immediately despite the outage. The response reports also showed who didn't reply, helping us improve.",
    author: "Martyn Waller",
    role: "Services Director",
    company: "Higgins Group"
  },
  {
    quote: "The Ping acknowledgement feature is extremely powerful. People hit the button and get on with their lives, we know they're safe, and the platform is very easy for administrators and keyholders to use.",
    author: "Anthony Butler",
    role: "Senior Manager",
    company: "ITOCHU Europe"
  },
  {
    quote: "Crises Control stands out because it was originally built for internal use—so it's designed around real user needs. It's this ongoing commitment to practical action that makes it a standout.",
    author: "Matt Kennedy",
    role: "Head of IT Services",
    company: "Incisive Media"
  }
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-16 sm:py-24" id="customers">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
            Trusted by Operations Leaders
          </p>
          <h2 className="mb-4 text-pretty text-3xl font-bold tracking-tight sm:text-4xl">
            Built for operational control. Proven in live incidents.
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="mx-auto max-w-4xl">
          <div className="relative rounded-xl border border-border bg-card p-8 sm:p-12">
            <Quote className="absolute left-6 top-6 h-8 w-8 text-muted-foreground/20" />
            
            <blockquote className="relative">
              <p className="mb-6 text-lg text-foreground sm:text-xl">
                &ldquo;{testimonials[currentIndex].quote}&rdquo;
              </p>
              <footer>
                <p className="font-semibold text-foreground">{testimonials[currentIndex].author}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[currentIndex].role}, {testimonials[currentIndex].company}
                </p>
              </footer>
            </blockquote>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      index === currentIndex ? "bg-primary" : "bg-muted"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={prevTestimonial} aria-label="Previous testimonial">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={nextTestimonial} aria-label="Next testimonial">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
