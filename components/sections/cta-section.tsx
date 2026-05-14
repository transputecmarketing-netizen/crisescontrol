import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section className="border-t border-border bg-muted/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-pretty text-3xl font-bold tracking-tight sm:text-4xl">
            When the next incident hits, be the organisation in control
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Book a 30-minute live demo with our team. See how to maintain operational control, coordinate response, and prove what happened—every time.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button size="lg" className="gap-2">
              Book a Live Demo
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2">
              <Phone className="h-4 w-4" />
              Talk to Sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
