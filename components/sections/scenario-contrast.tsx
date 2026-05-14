import { X, Check, AlertTriangle, Shield } from "lucide-react"

export function ScenarioContrast() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-pretty text-3xl font-bold tracking-tight sm:text-4xl">
            Control versus chaos
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            When incidents unfold, the difference determines recovery speed, disruption cost, and whether you can defend your response.
          </p>
        </div>

        {/* Contrast Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Without Control */}
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-destructive/10 p-2">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold text-destructive">Without coordination</h3>
            </div>
            <ul className="space-y-4">
              <ContrastItem negative>
                Duplicated effort and missed actions—no clear ownership means critical tasks fall through
              </ContrastItem>
              <ContrastItem negative>
                Conflicting decisions—responders act without visibility into what others are doing
              </ContrastItem>
              <ContrastItem negative>
                Extended disruption—unclear escalation paths delay recovery
              </ContrastItem>
              <ContrastItem negative>
                No defensible record—when auditors ask what happened, you&apos;re piecing together fragments
              </ContrastItem>
            </ul>
          </div>

          {/* With Crises Control */}
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-lg bg-emerald-500/10 p-2">
                <Shield className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-emerald-600">With Crises Control</h3>
            </div>
            <ul className="space-y-4">
              <ContrastItem>
                Clear ownership—every action has accountability, nothing falls through
              </ContrastItem>
              <ContrastItem>
                Real-time visibility—everyone sees the same operational picture
              </ContrastItem>
              <ContrastItem>
                Faster recovery—automated escalations and defined roles keep response on track
              </ContrastItem>
              <ContrastItem>
                Complete audit trail—defensible proof of every action, decision, and communication
              </ContrastItem>
            </ul>
          </div>
        </div>

        {/* Bottom Callout */}
        <div className="mt-12 rounded-xl border border-primary/30 bg-primary/5 p-8 text-center">
          <p className="text-xl font-medium text-foreground">
            When auditors ask what happened, have the answer.
          </p>
          <p className="mt-2 text-muted-foreground">
            Maintain a complete record of every alert, action, decision, and escalation—ready for GDPR, DORA, and regulatory scrutiny.
          </p>
        </div>
      </div>
    </section>
  )
}

function ContrastItem({ children, negative = false }: { children: React.ReactNode; negative?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <div className={`mt-0.5 rounded-full p-1 ${negative ? "bg-destructive/10" : "bg-emerald-500/10"}`}>
        {negative ? (
          <X className="h-4 w-4 text-destructive" />
        ) : (
          <Check className="h-4 w-4 text-emerald-600" />
        )}
      </div>
      <span className={negative ? "text-muted-foreground" : "text-foreground"}>{children}</span>
    </li>
  )
}
