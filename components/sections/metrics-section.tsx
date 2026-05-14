import { TrendingDown, Clock, Shield, Globe } from "lucide-react"

export function MetricsSection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header - Executive Focus */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-pretty text-3xl font-bold tracking-tight sm:text-4xl">
            Reduce organisational exposure
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Every minute of delay increases operational disruption, financial impact, and regulatory risk. Protect operational continuity and support board-level accountability.
          </p>
        </div>

        {/* Impact Callout */}
        <div className="mb-12 rounded-xl border border-amber-500/30 bg-amber-500/5 p-6 text-center">
          <p className="text-lg font-medium text-foreground">
            Every minute of delay increases operational disruption, cost, and risk.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            icon={TrendingDown}
            value="89%"
            label="Faster engagement"
            description="Median improvement in engaging responders vs. manual call trees"
          />
          <MetricCard
            icon={Clock}
            value="86%"
            label="Faster recovery"
            description="Customer-reported reduction in mean-time-to-recover"
          />
          <MetricCard
            icon={Shield}
            value="2.00s"
            label="Broadcast time"
            description="Multi-channel delivery to thousands of recipients"
          />
          <MetricCard
            icon={Globe}
            value="54"
            label="Countries"
            description="From local authorities to global enterprises"
          />
        </div>

        {/* ROI Points */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <ROIPoint
            title="Protect operational continuity"
            description="Coordinated response minimises disruption and accelerates recovery"
          />
          <ROIPoint
            title="Reduce organisational exposure"
            description="Clear ownership and automated escalations prevent incidents from escalating"
          />
          <ROIPoint
            title="Support board-level accountability"
            description="Defensible audit records ready for regulators, insurers, and leadership"
          />
          <ROIPoint
            title="Maintain defensible audit records"
            description="Complete proof of every action, decision, and communication"
          />
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Aggregate metrics across Crises Control customers, 2023–2025.
        </p>
      </div>
    </section>
  )
}

function MetricCard({
  icon: Icon,
  value,
  label,
  description
}: {
  icon: React.ComponentType<{ className?: string }>
  value: string
  label: string
  description: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 text-center">
      <div className="mx-auto mb-4 w-fit rounded-lg bg-primary/10 p-3">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <p className="text-4xl font-bold text-foreground">{value}</p>
      <p className="mb-2 text-sm font-medium text-foreground">{label}</p>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  )
}

function ROIPoint({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-4">
      <h4 className="mb-1 font-semibold text-foreground">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
