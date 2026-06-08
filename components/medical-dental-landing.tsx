"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Smile,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

type Service = {
  title: string;
  copy: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
};

type Doctor = {
  name: string;
  specialty: string;
  years: string;
  image: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

function useCounter(target: number, startWhen: boolean) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!startWhen || startedRef.current) return;
    startedRef.current = true;

    const start = performance.now();
    const duration = 1200;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [startWhen, target]);

  return value;
}

export default function MedicalDentalLanding() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const pageRef = useRef<HTMLElement | null>(null);
  const countersRef = useRef<HTMLDivElement | null>(null);

  const [countersVisible, setCountersVisible] = useState(false);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(cursorY, { stiffness: 90, damping: 24 });
  const heroY = useTransform(smoothY, [0, 900], [-20, 20]);
  const heroX = useTransform(smoothX, [0, 1400], [-18, 18]);

  const navItems = useMemo(
    () => [
      ["Services", "#services"],
      ["Why Choose Us", "#why-us"],
      ["Doctors", "#doctors"],
      ["Testimonials", "#testimonials"],
      ["Gallery", "#gallery"],
      ["Book", "#booking"],
      ["Contact", "#contact"],
    ] as const,
    [],
  );

  const dentalServices: Service[] = useMemo(
    () => [
      {
        title: "Dental Cleaning",
        copy: "Professional cleanings to remove plaque and keep your smile bright.",
        icon: Smile,
      },
      {
        title: "Tooth Extraction",
        copy: "Gentle, modern extraction techniques with careful post-care instructions.",
        icon: ShieldCheck,
      },
      {
        title: "Root Canal Treatment",
        copy: "Save your tooth with precise, pain-focused root canal therapy.",
        icon: Stethoscope,
      },
      {
        title: "Dental Braces",
        copy: "Orthodontic care for alignment, bite improvement, and confidence.",
        icon: HeartPulse,
      },
      {
        title: "Teeth Whitening",
        copy: "Premium whitening options for a refreshed, natural-looking result.",
        icon: Smile,
      },
      {
        title: "Dental Implants",
        copy: "Long-term replacements with advanced implant planning.",
        icon: Smile,
      },
    ],
    [],
  );

  const medicalServices: Service[] = useMemo(
    () => [
      {
        title: "General Consultation",
        copy: "Comprehensive evaluations and treatment guidance from experienced physicians.",
        icon: Stethoscope,
      },
      {
        title: "Family Medicine",
        copy: "Ongoing care for every stage of life—adults, teens, and children.",
        icon: Stethoscope,
      },
      {
        title: "Preventive Care",
        copy: "Screenings and wellness plans designed to keep you healthy long-term.",
        icon: Stethoscope,
      },
      {
        title: "Health Checkups",
        copy: "Targeted checkups tailored to your needs and medical history.",
        icon: Stethoscope,
      },
      {
        title: "Vaccination",
        copy: "Trusted immunization guidance for families and individuals.",
        icon: Stethoscope,
      },
      {
        title: "Laboratory Services",
        copy: "Reliable testing with clear results and clinical follow-up.",
        icon: Stethoscope,
      },
    ],
    [],
  );

  const whyChooseUs = useMemo(
    () => [
      {
        title: "Experienced Doctors",
        copy: "Specialists with proven clinical expertise and a patient-first approach.",
        icon: UserRound,
      },
      {
        title: "Modern Equipment",
        copy: "Advanced diagnostic and treatment tools for accurate care.",
        icon: ShieldCheck,
      },
      {
        title: "Affordable Healthcare",
        copy: "Transparent options and accessible care plans.",
        icon: CalendarCheck,
      },
      {
        title: "Easy Appointment Booking",
        copy: "Simple scheduling with confirmation and helpful reminders.",
        icon: Clock,
      },
      {
        title: "Safe & Clean Environment",
        copy: "Strict hygiene standards and sterilization protocols.",
        icon: Check,
      },
      {
        title: "Personalized Patient Care",
        copy: "Treatment plans built around your needs, comfort, and goals.",
        icon: Stethoscope,
      },
    ],
    [],
  );

  const doctors: Doctor[] = useMemo(
    () => [
      {
        name: "Dr. Sarah Mitchell",
        specialty: "Dentist",
        years: "12+ years",
        image: "/images/dr sarah.png",
      },
      {
        name: "Dr. Michael Reyes",
        specialty: "General Physician",
        years: "15+ years",
        image: "/images/dr michael.png",
      },
      {
        name: "Dr. Emma Carter",
        specialty: "Orthodontist",
        years: "9+ years",
        image: "/images/dr emma.png",
      },
    ],
    [],
  );

  const testimonials = useMemo(
    () => [
      {
        name: "Ava Thompson",
        quote:
          "The team was incredibly professional and reassuring. My dental visit felt calm and well-managed from start to finish.",
        detail: "Dental Cleaning • New Patient",
      },
      {
        name: "Daniel Brooks",
        quote:
          "I booked a quick consultation and got clear answers right away. The clinic felt spotless and modern.",
        detail: "Family Medicine • Consultation",
      },
      {
        name: "Sophia Ramirez",
        quote:
          "Staff were kind, the equipment was advanced, and the care plan was explained in a way I could fully understand.",
        detail: "Preventive Care • Follow-up",
      },
    ],
    [],
  );

  const gallery = useMemo(
    () => [
      { title: "Reception Area", image: "/images/gallery-reception.png" },
      { title: "Treatment Room", image: "/images/gallery-treatment.png" },
      { title: "Dental Equipment", image: "/images/gallery-equipment.png" },
      { title: "Medical Consultation Room", image: "/images/gallery-consultation.png" },
    ],
    [],
  );

  const counters = {
    patientsServed: 24500,
    yearsExperience: 120,
    specialists: 28,
  };

  const patientsCount = useCounter(counters.patientsServed, countersVisible);
  const yearsCount = useCounter(counters.yearsExperience, countersVisible);
  const specialistsCount = useCounter(counters.specialists, countersVisible);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 84%",
            },
          },
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [cursorX, cursorY]);

  useEffect(() => {
    if (!countersRef.current) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCountersVisible(true);
        }
      },
      { threshold: 0.35 },
    );

    obs.observe(countersRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <main ref={pageRef} className="min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.20),transparent_66%)] blur-sm md:block"
        style={{ x: smoothX, y: smoothY, translateX: "-50%", translateY: "-50%" }}
      />

      <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/70 px-4 py-3 shadow-[0_20px_60px_rgba(14,165,233,0.10)] backdrop-blur-2xl">
          <a href="#top" className="flex items-center gap-2 font-semibold text-[var(--text)]">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--primary)] text-white">
              <Smile  size={19} aria-hidden="true" />
            </span>
            Medicare Dental
          </a>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="transition hover:text-[var(--primary)]">
                {label}
              </a>
            ))}
          </div>

          <a
            href="#booking"
            className="hidden items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[rgba(14,165,233,0.25)] transition hover:-translate-y-0.5 md:flex"
          >
            Book Appointment
            <ArrowRight size={16} aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full bg-[var(--primary)] text-white md:hidden"
          >
            <Stethoscope  size={18} aria-hidden="true" />
          </button>
        </nav>

        {menuOpen ? (
          <div className="mx-auto mt-3 grid max-w-7xl gap-2 rounded-3xl border border-white/70 bg-white/90 p-4 text-sm font-semibold shadow-xl backdrop-blur-xl md:hidden">
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-[var(--text)] hover:bg-slate-50"
              >
                {label}
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <section
        id="top"
        className="relative min-h-screen px-4 pb-20 pt-32 sm:pt-36"
      >
        <div
          aria-hidden="true"
          className="mesh-bg absolute inset-0 pointer-events-none opacity-100"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-xl">
              <Stethoscope size={16} aria-hidden="true" /> Premium healthcare & dental clinic
            </div>

            <h1 className="font-display max-w-3xl text-balance text-5xl leading-[0.95] text-[var(--text)] sm:text-6xl lg:text-7xl">
              Your Trusted Partner for Better Health & Dental Care
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Professional medical and dental services with experienced doctors, advanced equipment, and compassionate care.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#booking"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[var(--primary)] px-7 py-4 font-semibold text-white shadow-2xl shadow-[rgba(14,165,233,0.25)] transition hover:-translate-y-1 hover:bg-[rgba(14,165,233,0.92)]"
              >
                Book Appointment
                <CalendarCheck className="transition group-hover:rotate-6" size={19} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-sky-100 bg-white/65 px-7 py-4 font-semibold text-slate-800 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white"
              >
                Contact Us
              </a>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-2 gap-3">
              {["Transparent care plans", "Same-week availability", "Patient-first comfort", "Modern clinic standards"].map(
                (item) => (
                  <div key={item} className="rounded-3xl bg-white/70 p-4 text-center shadow-sm ring-1 ring-slate-100">
                    <p className="text-sm font-bold text-slate-800">{item}</p>
                  </div>
                ),
              )}
            </div>
          </motion.div>

          <motion.div
            data-parallax="slow"
            className="relative z-10 mx-auto w-full max-w-3xl"
            style={{ x: heroX, y: heroY }}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: "easeOut" }}
          >
            <HeroClinicMock />
          </motion.div>
        </div>
      </section>

      <section id="services" className="px-4 pt-16 pb-20">
        <SectionIntro
          id="services"
          kicker="Signature services"
          title="Dental and medical care, designed for comfort"
          copy="Premium clinical standards, modern equipment, and compassionate doctors—so you feel safe at every step."
        />

        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-2">
            <ServiceGroup title="Dental Services" subtitle="Care for your smile" services={dentalServices} />
            <ServiceGroup title="Medical Services" subtitle="Care for your health" services={medicalServices} />
          </div>
        </div>
      </section>

      <section id="why-us" className="px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div data-reveal className="rounded-[2rem] bg-white p-8 shadow-[0_30px_90px_rgba(14,165,233,0.12)] ring-1 ring-slate-100 sm:p-10">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-sky-700/70">Why choose us</p>
            <h2 className="font-display text-balance text-4xl leading-tight sm:text-5xl">
              Clean clinics, trusted expertise, and personalized patient care.
            </h2>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {whyChooseUs.map((reason) => (
                <motion.div
                  key={reason.title}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"
                >
                  <reason.icon className="mb-4 text-[var(--primary)]" size={24} aria-hidden="true" />
                  <h3 className="font-semibold text-slate-900">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{reason.copy}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <div data-reveal className="rounded-[2rem] bg-gradient-to-br from-white to-sky-50 p-7 shadow-sm ring-1 ring-slate-100">
              <div className="mb-5 flex items-center justify-between">
                <p className="font-semibold text-slate-900">Clinic workflow</p>
                <Clock size={20} aria-hidden="true" className="text-[var(--primary)]" />
              </div>
              {["Welcome & check-in", "Clinical assessment", "Treatment & guidance", "Aftercare & follow-up"].map(
                (step, index) => (
                  <div
                    key={step}
                    className="flex items-center gap-4 border-t border-slate-100 py-4 first:border-t-0"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky-50 text-sm font-bold text-[var(--primary)]">
                      {index + 1}
                    </span>
                    <span className="font-medium text-slate-700">{step}</span>
                  </div>
                ),
              )}
            </div>

            <div data-reveal className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-100">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-700/70">Quality promise</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {["Sterile tools", "Clear pricing", "No rush visits", "Comfort-first care"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-3xl bg-slate-50 p-4 font-semibold text-slate-900 ring-1 ring-slate-100"
                    >
                      <Check className="mb-3 text-[var(--accent)]" size={18} aria-hidden="true" />
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="counters" className="px-4 pb-20">
        <div ref={countersRef} className="mx-auto max-w-7xl rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-100 sm:p-10">
          <div className="grid gap-6 sm:grid-cols-3">
            <CounterCard value={patientsCount} suffix="+" label="Patients Served" />
            <CounterCard value={yearsCount} suffix="+" label="Years Experience" />
            <CounterCard value={specialistsCount} suffix="+" label="Medical Specialists" />
          </div>
        </div>
      </section>

      <section id="doctors" className="px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="Professional team"
            title="Meet your doctors"
            copy="Meet specialists committed to patient comfort, clinical excellence, and clear communication."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {doctors.map((doctor) => (
              <motion.article
                key={doctor.name}
                data-reveal
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_70px_rgba(14,165,233,0.10)] ring-1 ring-slate-100"
              >
                <div className="relative h-64 overflow-hidden bg-sky-50">
                  <Image
                        src={doctor.image}
                        alt={`${doctor.name} - ${doctor.specialty}`}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover object-top transition duration-700 group-hover:scale-105"
                      />
                </div>
                <div className="p-6">
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-700/70">
                    {doctor.specialty}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{doctor.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{doctor.years} of experience</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="px-4 py-20">
        <div data-reveal className="mx-auto max-w-5xl rounded-[2rem] bg-white p-5 shadow-[0_30px_90px_rgba(14,165,233,0.10)] sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700/70">Testimonials</p>
              <h2 className="font-display mt-3 text-4xl text-slate-900">Trusted by patients</h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setActiveTestimonial((activeTestimonial - 1 + testimonials.length) % testimonials.length)}
                className="grid h-11 w-11 place-items-center rounded-full bg-sky-50 text-[var(--primary)] transition hover:bg-sky-100"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setActiveTestimonial((activeTestimonial + 1) % testimonials.length)}
                className="grid h-11 w-11 place-items-center rounded-full bg-[var(--primary)] text-white transition hover:bg-[rgba(14,165,233,0.92)]"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-8">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45 }}
            >
              <div className="mb-5 flex gap-1 text-emerald-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} fill="currentColor" size={18} aria-hidden="true" />
                ))}
              </div>
              <blockquote className="font-display text-3xl leading-tight text-slate-900">"{testimonials[activeTestimonial].quote}"</blockquote>
              <p className="mt-6 font-semibold text-slate-900">
                {testimonials[activeTestimonial].name}
                <span className="font-normal text-slate-600"> • {testimonials[activeTestimonial].detail}</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="gallery" className="px-4 pb-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="Clinic gallery"
            title="Clean spaces. Advanced care."
            copy="A modern environment built for comfort, privacy, and professional medical support."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((item, index) => (
              <motion.figure
                data-reveal
                key={`${item.title}-${index}`}
                whileHover={{ y: -10 }}
                className="group overflow-hidden rounded-[1.75rem] bg-white p-3 shadow-[0_24px_70px_rgba(14,165,233,0.10)] ring-1 ring-slate-100"
              >
                <div className="relative h-56 overflow-hidden rounded-[1.25rem] bg-sky-50">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-2 py-4 font-semibold text-slate-900">{item.title}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="px-4 pb-20">
        <div className="mx-auto grid max-w-7xl gap-5 rounded-[2rem] bg-gradient-to-br from-slate-950/[0.95] via-slate-900/[0.95] to-sky-900/[0.95] p-5 text-white shadow-[0_40px_120px_rgba(14,165,233,0.20)] ring-1 ring-white/10 lg:grid-cols-[0.95fr_1.05fr] lg:p-8">
          <div data-reveal className="p-4 sm:p-6">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/70">Book an appointment</p>
            <h2 className="font-display mt-4 text-balance text-4xl leading-tight sm:text-5xl">
              Get the care you deserve—book today.
            </h2>

            <div className="mt-8 grid gap-4 text-white/82">
              <p className="flex items-center gap-3">
                <Phone size={19} aria-hidden="true" /> (555) 013-CARE
              </p>
              <p className="flex items-center gap-3">
                <Mail size={19} aria-hidden="true" /> hello@medicareclinic.com
              </p>
              <p className="flex items-center gap-3">
                <MapPin size={19} aria-hidden="true" /> 48 Health Avenue, Suite 200
              </p>
            </div>
          </div>

          <form data-reveal className="grid gap-4 rounded-[1.5rem] bg-white p-5 text-slate-900 sm:grid-cols-2 sm:p-7">
            <label className="grid gap-2 text-sm font-semibold">
              Full Name
              <input
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                name="fullName"
                autoComplete="name"
                placeholder="e.g., Jordan Smith"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold">
              Phone Number
              <input
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                name="phone"
                autoComplete="tel"
                placeholder="e.g., (555) 123-4567"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold sm:col-span-2">
              Email
              <input
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                name="email"
                autoComplete="email"
                placeholder="e.g., name@example.com"
                type="email"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold sm:col-span-2">
              Service Needed
              <select
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                name="serviceNeeded"
                defaultValue={dentalServices[0]?.title}
              >
                <optgroup label="Dental Services">
                  {dentalServices.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Medical Services">
                  {medicalServices.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>

            <label className="grid gap-2 text-sm font-semibold">
              Preferred Date
              <input
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                name="preferredDate"
                type="date"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold">
              Preferred Time
              <input
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                name="preferredTime"
                type="time"
              />
            </label>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-4 font-semibold text-white shadow-lg shadow-[rgba(14,165,233,0.25)] transition hover:-translate-y-1 hover:bg-[rgba(14,165,233,0.92)] sm:col-span-2"
            >
              Submit Appointment Request
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      <section id="contact" className="px-4 pb-24">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div data-reveal className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-100 sm:p-10">
            <SectionHeader
              kicker="Contact"
              title="We’re here for you"
              copy="Reach out to schedule, ask questions, or request guidance before your visit."
            />

            <div className="mt-8 space-y-5 text-slate-700">
              <InfoRow icon={MapPin} label="Clinic Address" value="48 Health Avenue, Suite 200" />
              <InfoRow icon={Phone} label="Phone Number" value="(555) 013-CARE" />
              <InfoRow icon={Mail} label="Email" value="hello@medicareclinic.com" />
              <InfoRow icon={Clock} label="Clinic Hours" value="Mon–Sat: 9:00 AM – 6:00 PM" />
            </div>
          </div>

          <div data-reveal className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-slate-100 sm:p-7">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700/70">Google Map</p>
            <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-slate-50 ring-1 ring-slate-100">
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-sky-50 text-[var(--primary)]">
                  <MapPin size={22} aria-hidden="true" />
                </div>
                <p className="font-semibold text-slate-900">Map placeholder</p>
                <p className="text-sm text-slate-600">Embed your Google Maps link here.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-4 pb-10">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-white/80 p-6 shadow-sm ring-1 ring-slate-100 backdrop-blur-xl md:flex md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-slate-900">Medicare Dental & Medical Clinic</p>
            <p className="mt-1 text-sm text-slate-600">Trusted care for dental health and overall wellness.</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-4 md:mt-0 md:flex-nowrap md:justify-end">
            <div className="flex flex-wrap gap-4">
              {[
                ["Quick Links", "#services"],
                ["Services", "#services"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a key={href} href={href} className="text-sm font-semibold text-slate-700 hover:text-[var(--primary)]">
                  {label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {[ Mail, Phone].map((Icon, index) => (
                <a
                  key={index}
                  href={index === 0 ? "https://instagram.com" : index === 1 ? "mailto:hello@medicareclinic.com" : "#booking"}
                  aria-label={index === 0 ? "Instagram" : index === 1 ? "Email" : "Phone"}
                  className="grid h-10 w-10 place-items-center rounded-full bg-sky-50 text-[var(--primary)] transition hover:-translate-y-1 hover:bg-sky-100"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionIntro({
  id,
  kicker,
  title,
  copy,
}: {
  id: string;
  kicker: string;
  title: string;
  copy: string;
}) {
  return (
    <div id={id} className="mx-auto max-w-7xl px-4">
      <div data-reveal className="max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700/70">{kicker}</p>
        <h2 className="font-display mt-4 text-balance text-4xl leading-tight text-slate-900 sm:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">{copy}</p>
      </div>
    </div>
  );
}

function SectionHeader({ kicker, title, copy }: { kicker: string; title: string; copy: string }) {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700/70">{kicker}</p>
      <h2 className="font-display mt-3 text-balance text-4xl leading-tight text-slate-900 sm:text-5xl">{title}</h2>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{copy}</p>
    </div>
  );
}

function ServiceGroup({
  title,
  subtitle,
  services,
}: {
  title: string;
  subtitle: string;
  services: Service[];
}) {
  return (
    <div data-reveal className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-100 sm:p-9">
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-sky-700/70">{subtitle}</p>
      <h3 className="mt-3 text-2xl font-bold text-slate-900">{title}</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="group rounded-[1.5rem] border border-slate-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-50 text-[var(--primary)] ring-1 ring-sky-100">
                <service.icon size={22} aria-hidden="true" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">{service.title}</h4>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">{service.copy}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CounterCard({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <div className="rounded-[1.8rem] bg-gradient-to-br from-white to-sky-50 p-6 shadow-sm ring-1 ring-slate-100">
      <div className="text-3xl font-extrabold text-[var(--primary)]">
        {value.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-2 text-sm font-semibold text-slate-700">{label}</div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 grid h-10 w-10 place-items-center rounded-2xl bg-sky-50 text-[var(--primary)] ring-1 ring-sky-100">
        <Icon size={18} aria-hidden="true" />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-900">{label}</p>
        <p className="mt-1 text-sm text-slate-600">{value}</p>
      </div>
    </div>
  );
}

function HeroClinicMock() {
  return (
    <div className="relative">
      <div className="absolute -left-4 top-10 hidden h-20 w-20 rounded-full bg-emerald-100 blur-2xl sm:block" />
      <div className="relative rounded-[2rem] bg-white p-3 shadow-[0_38px_90px_rgba(14,165,233,0.22)]">
        <div className="overflow-hidden rounded-[2rem] bg-slate-950/[0.02]">
          <div className="flex items-center gap-2 border-b border-slate-200 bg-white/80 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-sky-500" />
            <span className="h-3 w-3 rounded-full bg-emerald-500" />
            <span className="h-3 w-3 rounded-full bg-lime-500" />
            <span className="ml-3 h-4 w-36 rounded-full bg-slate-200" />
          </div>

          <div className="grid gap-5 p-5 md:grid-cols-[0.82fr_1.18fr]">
            <div className="rounded-3xl bg-[var(--primary)] p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/75">Your care, simplified</p>
              <h3 className="font-display mt-4 text-3xl leading-tight">Trusted medical & dental services</h3>
              <div className="mt-8 space-y-3">
                {["Experienced doctors", "Advanced equipment", "Comfort-first care"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 text-sm">
                    <Check size={16} aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[360px] overflow-hidden rounded-3xl">
              <Image
                src="/images/dentist.png"
                alt="A professional dentist treating a patient in a modern clinic"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: 4 }}
        animate={{ opacity: 1, y: 0, rotate: 2 }}
        transition={{ duration: 0.8, delay: 0.35 }}
        className="absolute -bottom-12 -right-2 w-32 rounded-[2rem] bg-slate-900 p-2 shadow-2xl sm:w-44 lg:-right-10"
      >
        <div className="overflow-hidden rounded-[1.5rem] bg-white">
          <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-slate-200" />
          <div className="relative h-48 sm:h-60">
            <Image
              src="/images/dentist-lab.png"
              alt="Dental and medical clinic equipment"
              fill
              sizes="180px"
              className="object-cover"
            />
          </div>
          <div className="p-3">
            <div className="h-3 w-20 rounded-full bg-slate-200" />
            <div className="mt-2 h-3 w-14 rounded-full bg-slate-100" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

