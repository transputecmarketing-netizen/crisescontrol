import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">CC</span>
              </div>
              <span className="text-lg font-semibold">Crises Control</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Cloud-based operational incident coordination platform. Stay in control and prove your response.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="mb-4 font-semibold">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="transition-colors hover:text-foreground">Mass Notification</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">Incident Manager</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">SOS Panic Button</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">Audit & Compliance</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">CRAiG AI</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="transition-colors hover:text-foreground">About Us</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">Customers</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">Partners</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">Careers</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">Contact</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="transition-colors hover:text-foreground">Blog</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">Documentation</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">Security</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="#" className="transition-colors hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Crises Control. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>ISO 27001 Certified</span>
            <span>·</span>
            <span>ISO 9001 Certified</span>
            <span>·</span>
            <span>GDPR Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
