import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, ShieldCheck, Globe, Headphones } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pb-16 pt-12 sm:pb-24 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Copy */}
          <div className="max-w-2xl">
            {/* Trust Badge */}
            <div className="mb-6 flex items-center gap-2">
              <Badge variant="secondary" className="gap-1.5 px-3 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
                Trusted in 54 countries · Responding to live incidents now
              </Badge>
            </div>

            {/* SaaS Positioning - CRITICAL */}
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-primary">
              Cloud-Based Operational Incident Coordination Platform
            </p>

            {/* Main Headline */}
            <h1 className="mb-6 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Stay in control when it matters most
            </h1>

            {/* Key Differentiator - Strengthened */}
            <p className="mb-4 text-xl text-foreground">
              Most organisations can send alerts. Very few can coordinate response, maintain accountability, and <span className="font-semibold">prove what happened afterwards</span>.
            </p>

            {/* Supporting Copy - Control vs Chaos */}
            <p className="mb-8 text-lg text-muted-foreground">
              When incidents unfold, the difference between <span className="font-medium text-foreground">control and chaos</span> determines how quickly you recover, how much disruption you face, and whether you can defend your response afterwards.
            </p>

            {/* CTAs */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="gap-2">
                Book a Live Demo
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Play className="h-4 w-4" />
                Watch 90s Tour
              </Button>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>ISO 27001 & ISO 9001 certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-emerald-600" />
                <span>GDPR-compliant EU data residency</span>
              </div>
              <div className="flex items-center gap-2">
                <Headphones className="h-4 w-4 text-emerald-600" />
                <span>24/7 support · 99.99% SLA</span>
              </div>
            </div>
          </div>

          {/* Right Column - Live Dashboard Preview */}
          <div className="relative">
            <div className="rounded-xl border border-border bg-card p-4 shadow-2xl">
              {/* Dashboard Header */}
              <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                  <span className="font-mono text-xs text-muted-foreground">command.crises-control.com</span>
                </div>
                <Badge variant="outline" className="text-xs">Live</Badge>
              </div>

              {/* Active Incidents */}
              <div className="mb-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium">Active Incidents</span>
                  <Badge className="bg-destructive text-destructive-foreground">3</Badge>
                </div>
                <div className="space-y-2">
                  <IncidentRow severity="critical" id="INC-7214" title="Fire alarm · Bldg A" location="London HQ" />
                  <IncidentRow severity="warning" id="INC-7213" title="IT outage · SEA region" location="Singapore" />
                  <IncidentRow severity="info" id="INC-7212" title="Weather advisory" location="Manchester" />
                </div>
              </div>

              {/* Response Metrics */}
              <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
                <div>
                  <p className="text-xs text-muted-foreground">Acknowledgements</p>
                  <p className="text-2xl font-bold text-foreground">180/180</p>
                  <p className="text-xs text-emerald-600">100% · avg 34s</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Channels Active</p>
                  <div className="mt-1 flex gap-2">
                    <ChannelBadge name="SMS" percent={98} />
                    <ChannelBadge name="Push" percent={94} />
                    <ChannelBadge name="Email" percent={88} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function IncidentRow({ severity, id, title, location }: { severity: "critical" | "warning" | "info"; id: string; title: string; location: string }) {
  const severityStyles = {
    critical: "bg-red-500/10 text-red-600 border-red-500/20",
    warning: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    info: "bg-blue-500/10 text-blue-600 border-blue-500/20"
  }

  return (
    <div className={`flex items-center justify-between rounded-lg border p-3 ${severityStyles[severity]}`}>
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium uppercase">{severity}</span>
          <span className="font-mono text-xs opacity-70">{id}</span>
        </div>
        <p className="text-sm font-medium">{title}</p>
      </div>
      <span className="text-xs opacity-70">{location}</span>
    </div>
  )
}

function ChannelBadge({ name, percent }: { name: string; percent: number }) {
  return (
    <div className="rounded bg-muted px-2 py-1 text-center">
      <p className="text-xs font-medium">{name}</p>
      <p className="text-xs text-muted-foreground">{percent}%</p>
    </div>
  )
}
