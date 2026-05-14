import { Button } from "@/components/ui/button"
import { Zap, Globe, Users, FileText, ArrowRight } from "lucide-react"

export function CraigSection() {
  return (
    <section className="border-y border-border bg-muted/30 py-16 sm:py-24" id="craig">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left - Content */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <Zap className="h-4 w-4" />
              Meet CRAiG · Real-Time Decision Support
            </div>
            <h2 className="mb-4 text-pretty text-3xl font-bold tracking-tight sm:text-4xl">
              Clarity when decisions matter most
            </h2>
            <p className="mb-6 text-lg text-muted-foreground">
              CRAiG provides real-time decision support—drafting role-specific communications, translating across 30+ languages, and freeing operators to focus on decisions, not drafting.
            </p>

            {/* Key Capabilities */}
            <div className="mb-8 space-y-4">
              <CapabilityItem
                icon={Globe}
                title="Multilingual communication"
                description="Instant translation into 30+ languages for global teams and stakeholders"
              />
              <CapabilityItem
                icon={Users}
                title="Role-aware updates"
                description="Different communications for board, staff, and frontline responders—automatically"
              />
              <CapabilityItem
                icon={FileText}
                title="Grounded in your incident plan"
                description="Responses based on your playbooks and procedures—no guesswork, no hallucinations"
              />
            </div>

            <Button className="gap-2">
              Explore CRAiG
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Right - Visual */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-lg">
            <div className="mb-4 flex items-center gap-2 border-b border-border pb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                C
              </div>
              <div>
                <p className="font-semibold">CRAiG</p>
                <p className="text-xs text-muted-foreground">Decision Support Active</p>
              </div>
            </div>

            {/* Sample Interaction */}
            <div className="space-y-4">
              <div className="rounded-lg bg-muted/50 p-3">
                <p className="text-xs text-muted-foreground">Operator request</p>
                <p className="text-sm">&ldquo;Draft an update for the board on the IT outage in Singapore&rdquo;</p>
              </div>
              <div className="rounded-lg border border-primary/30 bg-primary/5 p-3">
                <p className="text-xs text-primary">CRAiG response · 2.3s</p>
                <p className="text-sm">
                  &ldquo;Board Update: IT outage affecting SEA region identified at 14:23 GMT. Response team activated. Service restoration estimated within 2 hours. Customer impact: minimal—failover systems operational. Full incident report will follow resolution.&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="rounded bg-muted px-2 py-1">EN</span>
                <span className="rounded bg-muted px-2 py-1">DE</span>
                <span className="rounded bg-muted px-2 py-1">FR</span>
                <span className="rounded bg-muted px-2 py-1">JP</span>
                <span>+26 more</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CapabilityItem({
  icon: Icon,
  title,
  description
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
}) {
  return (
    <div className="flex gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
