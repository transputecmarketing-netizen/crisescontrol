import { Bell, Users, FileCheck, ArrowRight } from "lucide-react"

export function OperatingRhythm() {
  return (
    <section className="border-y border-border bg-muted/30 py-16 sm:py-24" id="platform">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
            The Operating Rhythm of Operational Control
          </p>
          <h2 className="mb-4 text-pretty text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Four levels from awareness to accountability
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Progress through each level to achieve full operational control and defensible proof of every response.
          </p>
        </div>

        {/* Levels Grid */}
        <div className="grid gap-6 md:grid-cols-4">
          <StepCard
            number="Level 1"
            icon={Bell}
            title="Awareness"
            description="Multi-channel alerts reach the right people in seconds. Acknowledgement tracking confirms who knows and who needs follow-up."
            stats={[
              { label: "Broadcast", value: "<3s" },
              { label: "Reach", value: "Global" }
            ]}
          />
          <StepCard
            number="Level 2"
            icon={Users}
            title="Coordination"
            description="Clear ownership. Real-time visibility. Automated escalations ensure no action falls through and no decisions conflict."
            stats={[
              { label: "Visibility", value: "Real-time" },
              { label: "Escalation", value: "Auto" }
            ]}
          />
          <StepCard
            number="Level 3"
            icon={ArrowRight}
            title="Execution"
            description="Track every task to completion. Monitor progress. Maintain control until the incident is resolved."
            stats={[
              { label: "Tracking", value: "Live" },
              { label: "Control", value: "Full" }
            ]}
          />
          <StepCard
            number="Level 4"
            icon={FileCheck}
            title="Accountability"
            description="Complete audit trail. Defensible records. When auditors ask what happened, you have the answer—instantly."
            stats={[
              { label: "Audit trail", value: "Complete" },
              { label: "Recovery", value: "86% faster" }
            ]}
            highlighted
          />
        </div>
      </div>
    </section>
  )
}

function StepCard({
  number,
  icon: Icon,
  title,
  description,
  stats,
  highlighted = false
}: {
  number: string
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  stats: { label: string; value: string }[]
  highlighted?: boolean
}) {
  return (
    <div
      className={`relative flex flex-col rounded-xl border p-6 transition-all ${
        highlighted
          ? "border-primary bg-primary/5 shadow-lg"
          : "border-border bg-card hover:border-primary/50 hover:shadow-md"
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-sm text-muted-foreground">{number}</span>
        <div className={`rounded-lg p-2 ${highlighted ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="mb-6 flex-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-auto border-t border-border pt-4">
        <div className="flex justify-between gap-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-lg font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
