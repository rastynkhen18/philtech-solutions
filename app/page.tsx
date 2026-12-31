import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Check,
  Cpu,
  Globe2,
  MonitorCog,
  PackageCheck,
  ReceiptText,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import philtechLogo from "../assets/philtech.png";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const services = [
  {
    number: "01",
    icon: ReceiptText,
    title: "POS System",
    description:
      "Sales, receipts, inventory, cashier management and sales reports in one fast system.",
  },
  {
    number: "02",
    icon: Cpu,
    title: "POS Hardware & Equipment",
    description:
      "Terminals, receipt printers, barcode scanners, cash drawers and displays, installed and set up.",
  },
  {
    number: "03",
    icon: Globe2,
    title: "Web Development",
    description:
      "Mobile-responsive corporate websites, online stores, portals and web applications.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "ERP System",
    description:
      "Sales, purchasing, inventory, accounting, HR and payroll on one shared source of data.",
  },
  {
    number: "05",
    icon: MonitorCog,
    title: "Management Information System",
    description:
      "Company data organized into reports and dashboards for timely decisions.",
  },
  {
    number: "06",
    icon: PackageCheck,
    title: "Business Management System",
    description:
      "Customers, transactions, expenses, staff tasks and reports in one place.",
  },
  {
    number: "07",
    icon: Wrench,
    title: "IT Preventive Maintenance",
    description:
      "Scheduled inspection, cleaning, updating and testing to prevent breakdowns and reduce downtime.",
  },
];

const process = [
  "Consultation",
  "Proposal",
  "Development",
  "Deployment",
  "Training",
  "Support",
];

const values = [
  ["Integrity", "Honest advice, transparent pricing and true commitments."],
  ["Excellence", "High standards from consultation to support."],
  ["Innovation", "Technology that brings measurable value."],
  ["Customer Focus", "We listen first and design around how you work."],
  ["Reliability", "We respond when needed and stand behind our work."],
  ["Teamwork", "We work closely with clients toward shared results."],
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" aria-label="PHILTECH Solutions home">
            <Image
              src={philtechLogo}
              alt="PHILTECH Solutions"
              className="h-12 w-auto"
              priority
            />
          </a>
          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 text-sm font-medium text-white/75 md:flex">
            <a className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white" href="#about">About</a>
            <a className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white" href="#services">Services</a>
            <a className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white" href="#process">How we work</a>
            <a className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white" href="#contact">Contact</a>
          </nav>
          <Button
            render={<a href="#contact" />}
            nativeButton={false}
            variant="outline"
            size="lg"
            className="border-white/30 bg-white/10 text-white hover:bg-white/20"
          >
            Let&apos;s talk <ArrowRight />
          </Button>
        </div>
      </header>

      <section id="top" className="relative isolate flex min-h-[760px] items-center bg-slate-950 pt-24 text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_22%,rgba(37,99,235,.35),transparent_32%),linear-gradient(115deg,#020617_0%,#0f172a_65%,#172554_100%)]" />
        <div className="absolute right-[-12%] top-28 -z-10 h-[520px] w-[520px] rounded-full border-[90px] border-blue-500/10" />
        <div className="mx-auto grid w-full max-w-7xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <Badge variant="soft" className="mb-7 gap-2 border-blue-300/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-100">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              Technology that works for your business
            </Badge>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Practical technology.
              <span className="block text-blue-400">Built around you.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              PHILTECH Solutions helps businesses work faster, smarter and with greater control through reliable software, hardware and IT services.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                render={<a href="#services" />}
                nativeButton={false}
                size="lg"
                className="h-12 px-6 text-base"
              >
                Explore our solutions <ArrowRight />
              </Button>
              <Button
                render={<a href="#about" />}
                nativeButton={false}
                size="lg"
                variant="outline"
                className="h-12 border-white/20 bg-white/5 px-6 text-base text-white hover:bg-white/10"
              >
                About PHILTECH
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
              {["Software", "Hardware", "Web", "IT Support"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <Check className="size-4 text-blue-400" /> {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -inset-5 rounded-[2rem] bg-blue-500/10 blur-2xl" />
            <Card className="relative overflow-hidden border-white/10 bg-slate-900/80 py-0 text-white shadow-2xl backdrop-blur">
              <CardHeader className="border-b border-white/10 bg-slate-950/50 px-6 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <CardDescription className="text-slate-400">Business overview</CardDescription>
                    <CardTitle className="mt-1 text-xl">Your operations, connected</CardTitle>
                  </div>
                  <div className="rounded-lg bg-blue-500 p-2"><BarChart3 className="size-5" /></div>
                </div>
              </CardHeader>
              <CardContent className="grid gap-4 p-6">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    ["Sales", "Live"],
                    ["Inventory", "Synced"],
                    ["Reports", "Ready"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="mt-2 text-sm font-medium">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-white/10 bg-slate-950/60 p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-sm text-slate-300">Monthly performance</span>
                    <span className="text-xs text-emerald-400">On track</span>
                  </div>
                  <div className="flex h-36 items-end gap-3">
                    {[35, 52, 43, 72, 58, 88, 76].map((height, index) => (
                      <div key={index} className="flex-1 rounded-t bg-blue-500/80" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4">
                  <ShieldCheck className="size-5 text-emerald-400" />
                  <p className="text-sm text-emerald-100">Reliable support beyond delivery</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="about" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
          <div>
            <Badge variant="soft">About us</Badge>
            <h2 className="section-title">Technology that understands how you operate.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              PHILTECH Solutions Inc. is an information technology company that helps businesses work faster, smarter and with greater control. We design, deliver and support the software, hardware and technical services organizations rely on every day.
            </p>
            <p className="mt-5 leading-7 text-slate-600">
              We begin by understanding how each client operates, then build solutions that fit their size, budget and goals. Our relationship continues after installation through training, maintenance and dependable support.
            </p>
          </div>
          <Card className="border-slate-200 bg-slate-50 py-0">
            <CardContent className="p-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-blue-600">Our mission</p>
                  <p className="mt-3 leading-7 text-slate-700">
                    To empower businesses through reliable, practical and affordable technology solutions, delivered with integrity, expertise and responsive service.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-blue-600">Our vision</p>
                  <p className="mt-3 leading-7 text-slate-700">
                    To be a trusted and leading technology partner in the Philippines, recognized for innovative solutions and excellent service.
                  </p>
                </div>
              </div>
              <div className="mt-8 border-t border-slate-200 pt-8">
                <p className="text-sm font-semibold text-slate-900">Our commitment</p>
                <p className="mt-3 leading-7 text-slate-600">
                  We deliver quality solutions, protect client confidentiality and build long-term partnerships. Your growth is the measure of our success.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="services" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="soft">Products & services</Badge>
            <h2 className="section-title">One partner for your technology needs.</h2>
            <p className="mt-5 text-lg text-slate-600">Software, hardware, web and maintenance designed to move your business forward.</p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ number, icon: Icon, title, description }) => (
              <Card key={title} className="group border-slate-200 bg-white py-0 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                <CardHeader className="px-6 pt-6">
                  <div className="flex items-start justify-between">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <Icon className="size-6" />
                    </div>
                    <span className="text-sm font-semibold text-slate-300">{number}</span>
                  </div>
                  <CardTitle className="pt-5 text-xl">{title}</CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <CardDescription className="text-base leading-7">{description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-slate-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
            <div>
              <Badge className="border-blue-300/20 bg-blue-400/10 text-blue-300">How we work</Badge>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Clear from consultation to support.</h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-slate-300">
              A straightforward process keeps every project aligned, reviewed and ready for your team.
            </p>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-6">
            {process.map((step, index) => (
              <div key={step} className="bg-slate-950 p-6">
                <span className="text-sm text-blue-400">0{index + 1}</span>
                <h3 className="mt-8 text-lg font-semibold">{step}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {[
                    "Discuss your needs and goals.",
                    "Clear scope, timeline and cost.",
                    "Build and review with you.",
                    "Test, install and launch.",
                    "Prepare your team.",
                    "Updates and preventive care.",
                  ][index]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <Badge variant="soft">Why choose us</Badge>
            <h2 className="section-title">Support that continues after delivery.</h2>
            <div className="mt-8 space-y-5">
              {[
                ["One technology partner", "Software, hardware, web and maintenance from one provider."],
                ["Solutions that fit", "Tailored to your processes and ready to grow."],
                ["Practical value", "We recommend what you need, within budget."],
                ["Support beyond delivery", "Training, troubleshooting and upgrades."],
              ].map(([title, text]) => (
                <div key={title} className="flex gap-4">
                  <div className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <Check className="size-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{title}</h3>
                    <p className="mt-1 text-slate-600">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Badge variant="soft">Core values</Badge>
            <h2 className="section-title">What guides every decision.</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {values.map(([title, text]) => (
                <Card key={title} className="border-slate-200 py-0">
                  <CardContent className="p-5">
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr] lg:items-center">
            <div>
              <Badge variant="soft">Who we serve</Badge>
              <h2 className="section-title">Built for growing organizations.</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["Retail", "Wholesale", "Restaurants", "Service businesses", "Schools", "Clinics", "Offices", "Enterprises"].map((item) => (
                <div key={item} className="rounded-xl border border-slate-200 bg-white p-4 text-center text-sm font-medium text-slate-700">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="relative isolate bg-blue-600 py-24 text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_20%,rgba(255,255,255,.18),transparent_28%),linear-gradient(135deg,#1d4ed8,#2563eb)]" />
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <Badge className="border-white/20 bg-white/10 text-white">Contact us</Badge>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Let&apos;s solve your next technology challenge.</h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-blue-100">
              Tell us how your business operates. We&apos;ll help you find a practical solution that fits.
            </p>
            <Button
              render={<a href="mailto:philtechsolutions27@gmail.com" />}
              nativeButton={false}
              size="lg"
              className="mt-8 h-12 bg-white px-6 text-blue-700 hover:bg-blue-50"
            >
              Send us a message <ArrowRight />
            </Button>
          </div>
          <Card className="border-white/15 bg-white/10 py-0 text-white shadow-none backdrop-blur">
            <CardContent className="grid gap-6 p-7 sm:grid-cols-2">
              {[
                ["Address", "2nd Floor, LB Pagala Bldg. Muzon Proper, San Jose del Monte, Philippines, 3023", "MapPin"],
                ["Phone", "0967 082 1565", "Phone"],
                ["Email", "philtechsolutions27@gmail.com", "Mail"],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">{label}</p>
                  <p className="mt-2 break-words text-sm text-white">{value}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="bg-slate-950 py-8 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-white">PHILTECH Solutions Inc.</p>
            <p className="mt-1 text-sm">Technology that works for your business.</p>
          </div>
          <Separator className="bg-white/10 md:hidden" />
          <nav className="flex flex-wrap gap-5 text-sm">
            <a className="transition hover:text-white" href="#about">About</a>
            <a className="transition hover:text-white" href="#services">Services</a>
            <a className="transition hover:text-white" href="#process">Process</a>
            <a className="transition hover:text-white" href="#contact">Contact</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
