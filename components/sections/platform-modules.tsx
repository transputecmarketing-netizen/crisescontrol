import { Send, LayoutDashboard, AlertCircle, FileText, BarChart3, ClipboardCheck, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PlatformModules() {
  return (
    <section className="border-y border-border bg-muted/30 py-16 sm:py-24" id="solutions">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-primary">
            Operational Incident Coordination Platform
          </p>
          <h2 className="mb-4 text-pretty text-3xl font-bold tracking-tight sm:text-4xl">
            One platform. Complete operational control.
          </h2>
          <p className="max-w-3xl text-lg text-muted-foreground">
            Everything your response team needs—unified data, clear ownership, and full accountability at every stage.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ModuleCard
            icon={Send}
            title="PING Mass Notification"
            description="Reach everyone in seconds—with proof of delivery and acknowledgement."
            features={[
              "Multi-channel delivery (SMS, email, voice, push)",
              "Acknowledgement tracking with receipts",
              "Geo-targeted broadcasts",
              "Pre-built templates for rapid deployment"
            ]}
          />
          <ModuleCard
            icon={LayoutDashboard}
            title="Incident Manager"
            description="Coordinate response with clear ownership and real-time visibility."
            features={[
              "Incident classification and priority",
              "Task assignment with clear accountability",
              "Automated escalation paths",
              "Live operational dashboards"
            ]}
          />
          <ModuleCard
            icon={AlertCircle}
            title="SOS Panic Button"
            description="Duty-of-care protection with instant location tracking."
            features={[
              "Lone-worker protection",
              "Silent-mode activation",
              "GPS location tracking",
              "Instant supervisor alerts"
            ]}
          />
          <ModuleCard
            icon={FileText}
            title="Incident Plan Builder"
            description="200+ templates aligned to your organisation&apos;s playbooks."
            features={[
              "Pre-built incident templates",
              "Configurable escalation paths",
              "Conditional logic workflows",
              "Version control and audit history"
            ]}
          />
          <ModuleCard
            icon={BarChart3}
            title="Response Analytics"
            description="Measure response effectiveness and identify operational gaps."
            features={[
              "Response-time metrics",
              "Channel performance comparison",
              "Trend analysis and reporting",
              "Executive-ready exports"
            ]}
          />
          <ModuleCard
            icon={ClipboardCheck}
            title="Audit & Compliance"
            description="Defensible proof of every action for regulators and leadership."
            features={[
              "Complete audit trail",
              "ISO/SOC2/GDPR/DORA ready",
              "Custom report builder",
              "Stakeholder and regulator exports"
            ]}
            highlighted
          />
        </div>
      </div>
    </section>
  )
}

function ModuleCard({
  icon: Icon,
  title,
  description,
  features,
  highlighted = false
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  features: string[]
  highlighted?: boolean
}) {
  return (
    <div
      className={`group flex flex-col rounded-xl border p-6 transition-all ${
        highlighted
          ? "border-primary bg-primary/5"
          : "border-border bg-card hover:border-primary/50 hover:shadow-md"
      }`}
    >
      <div className={`mb-4 w-fit rounded-lg p-2 ${highlighted ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <p className="mb-4 text-sm text-muted-foreground">{description}</p>
      <ul className="mb-6 flex-1 space-y-2">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm">
            <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button variant="ghost" className="mt-auto w-fit gap-2 p-0 text-sm font-medium hover:bg-transparent hover:text-primary">
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </div>
  )
}
