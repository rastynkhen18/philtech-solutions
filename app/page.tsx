"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Check,
  Cpu,
  Globe2,
  Menu,
  MonitorCog,
  PackageCheck,
  ReceiptText,
  Wrench,
  X,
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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#top"
            aria-label="PHILTECH Solutions home"
            className="flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src={philtechLogo}
              alt="PHILTECH Solutions"
              className="h-34 w-auto"
              priority
            />
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
            <a className="transition hover:text-slate-950" href="#about">About</a>
            <a className="transition hover:text-slate-950" href="#services">Services</a>
            <a className="transition hover:text-slate-950" href="#process">How we work</a>
            <a className="transition hover:text-slate-950" href="#contact">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              render={<a href="#contact" />}
              nativeButton={false}
              size="lg"
              className="hidden sm:inline-flex"
            >
              Let&apos;s talk <ArrowRight />
            </Button>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="size-10 rounded-full text-slate-700 hover:bg-slate-100 hover:text-slate-950 lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-slate-200 bg-background p-3 shadow-2xl lg:hidden"
          >
            {[
              ["About", "#about"],
              ["Services", "#services"],
              ["How we work", "#process"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
              >
                {label}
              </a>
            ))}
            <Button
              render={<a href="#contact" onClick={() => setMenuOpen(false)} />}
              nativeButton={false}
              size="lg"
              className="mt-2 w-full"
            >
              Let&apos;s talk <ArrowRight />
            </Button>
          </nav>
        )}
      </header>

      <section id="top" className="relative isolate flex min-h-[760px] items-center bg-slate-50 pt-[68px] text-slate-950">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,.95),transparent_48%),radial-gradient(circle_at_50%_100%,color-mix(in_oklch,var(--primary),transparent_94%),transparent_38%)]" />
        <div className="mx-auto w-full max-w-[1440px] px-5 py-24 text-center sm:px-8 lg:px-12">
          <div className="mx-auto max-w-5xl">
            <Badge variant="soft" className="mb-7 rounded-full border-slate-200 bg-white px-4 py-2 text-slate-600 shadow-sm">
              Technology that works for your business
            </Badge>
            <h1 className="mx-auto max-w-5xl text-5xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-[68px]">
              Practical technology
              <span className="block text-primary">built around you.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              Reliable software, hardware and IT solutions for businesses that want to work faster, smarter and with greater control.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                render={<a href="#services" />}
                nativeButton={false}
                size="lg"
              >
                Explore our solutions <ArrowRight />
              </Button>
              <Button
                render={<a href="#about" />}
                nativeButton={false}
                size="lg"
                variant="outline"
              >
                About PHILTECH
              </Button>
            </div>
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
              className="mt-8 bg-white text-blue-700 hover:bg-blue-50"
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
