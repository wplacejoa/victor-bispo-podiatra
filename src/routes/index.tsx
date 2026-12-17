import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bandage,
  ClipboardCheck,
  Clock,
  Footprints,
  HeartHandshake,
  HeartPulse,
  Instagram,
  MapPin,
  Microscope,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

import heroImage from "@/assets/victor-bispo-consultorio.jpg.asset.json";
import profileImage from "@/assets/victor-bispo-perfil.png.asset.json";
import { BookingForm } from "@/components/site/BookingForm";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { CLINIC, MAPS_EMBED_URL, MAPS_URL, SERVICES, type ServiceId } from "@/lib/clinic";

const TITLE = "Victor Bispo | Enfermeiro Podiatra em Curitiba - Mercês";
const DESCRIPTION =
  "Podologia com enfermeiro podiatra nas Mercês, Curitiba: unha encravada, micoses, calosidades e pé diabético. Agende pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICE_ICONS: Record<ServiceId, LucideIcon> = {
  "unha-encravada": Bandage,
  micoses: Microscope,
  calosidades: Footprints,
  "pe-diabetico": HeartPulse,
  "podologia-clinica": ShieldCheck,
  avaliacao: ClipboardCheck,
};

const NAV = [
  { href: "#servicos", label: "Serviços" },
  { href: "#agendar", label: "Agendar" },
  { href: "#sobre", label: "Sobre" },
  { href: "#localizacao", label: "Localização" },
];

const ABOUT = [
  {
    icon: Stethoscope,
    title: "Enfermagem e Podiatria",
    text: "Formação em Enfermagem com atuação em Podiatria: um olhar clínico completo para a saúde dos seus pés.",
  },
  {
    icon: ShieldCheck,
    title: "Biossegurança",
    text: "Protocolos rigorosos de higiene e segurança em cada etapa do atendimento.",
  },
  {
    icon: Sparkles,
    title: "Materiais esterilizados",
    text: "Instrumentais esterilizados e materiais descartáveis para a sua proteção.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento humanizado",
    text: "Escuta atenta, cuidado sem pressa e orientações claras para o dia a dia.",
  },
];

const waButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 font-bold text-whatsapp-foreground transition hover:brightness-105 active:scale-[0.98]";
const primaryButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 font-bold text-primary-foreground transition hover:bg-primary/90 active:scale-[0.98]";
const outlineButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/30 bg-card px-5 font-bold text-primary transition hover:bg-secondary active:scale-[0.98]";

function Index() {
  const [service, setService] = useState("");

  function bookService(name: string) {
    setService(name);
    document.getElementById("agendar")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5 md:flex md:justify-between">
            <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
              <img
                src={profileImage.url}
                alt=""
                width={256}
                height={256}
                className="size-11 shrink-0 rounded-full object-cover ring-2 ring-primary/20"
              />
              <span className="min-w-0 leading-tight">
                <span className="block truncate font-extrabold text-primary">Victor Bispo</span>
                <span className="block truncate text-xs font-medium text-muted-foreground">
                  Enfermeiro Podiatra
                </span>
              </span>
            </a>
            <nav aria-label="Principal" className="hidden items-center gap-6 md:flex">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold text-foreground hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href={CLINIC.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full bg-whatsapp px-3.5 text-sm font-bold text-whatsapp-foreground"
            >
              <WhatsAppIcon className="size-4 shrink-0" />
              <span className="sm:hidden">Agendar</span>
              <span className="hidden sm:inline">Agendar no WhatsApp</span>
            </a>
          </div>
          <nav
            aria-label="Seções"
            className="-mx-4 flex justify-between gap-1 border-t border-border px-4 md:hidden"
          >
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2.5 text-sm font-semibold text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="inicio" className="bg-linear-to-b from-background to-secondary">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 pb-12 md:grid-cols-2 md:items-center md:gap-12 md:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-primary">
                <MapPin className="size-4 shrink-0" />
                Mercês · Curitiba - PR
              </p>
              <h1 className="mt-4 text-[2rem] leading-[1.15] font-extrabold tracking-tight text-balance text-primary md:text-5xl">
                Cuidado especializado e saúde para os seus pés em Curitiba
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Atendimento com enfermeiro podiatra nas Mercês. Agende sua avaliação de forma rápida
                e sem complicação.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="#agendar" className={primaryButton}>
                  Agendar Consulta
                </a>
                <a
                  href={CLINIC.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={waButton}
                >
                  <WhatsAppIcon className="size-5 shrink-0" />
                  Falar no WhatsApp
                </a>
              </div>
            </div>
            <div>
              <img
                src={heroImage.url}
                alt="Victor Bispo, enfermeiro podiatra, de jaleco branco em seu consultório de podologia"
                width={1792}
                height={1008}
                fetchPriority="high"
                className="aspect-4/3 w-full rounded-3xl object-cover object-[15%_center] shadow-soft md:aspect-square md:object-[35%_center]"
              />
              <div className="mt-3 flex items-center gap-3 rounded-2xl bg-card p-3 shadow-soft">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Clock className="size-5" />
                </span>
                <p className="text-sm leading-snug">
                  <span className="block font-bold text-primary">Segunda a Domingo</span>
                  <span className="text-muted-foreground">das 09h00 às 18h00</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 className="text-2xl font-extrabold tracking-tight text-primary md:text-4xl">
            Serviços
          </h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Cuidado clínico para cada necessidade dos seus pés.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => {
              const Icon = SERVICE_ICONS[s.id];
              return (
                <li
                  key={s.id}
                  className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-soft"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 text-lg leading-snug font-bold text-primary">{s.title}</h3>
                  <p className="mt-2 grow text-muted-foreground">{s.description}</p>
                  <button
                    type="button"
                    onClick={() => bookService(s.name)}
                    aria-label={`Agendar este serviço: ${s.name}`}
                    className="mt-4 inline-flex min-h-11 items-center self-start text-sm font-bold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                  >
                    Agendar este serviço →
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="agendar" className="bg-secondary py-14 md:py-20">
          <div className="mx-auto max-w-2xl px-4">
            <h2 className="text-2xl font-extrabold tracking-tight text-primary md:text-4xl">
              Agende seu atendimento
            </h2>
            <p className="mt-2 mb-8 text-muted-foreground">
              Escolha o serviço, o dia e o horário. Em seguida, envie o pedido direto para o
              WhatsApp do Victor.
            </p>
            <BookingForm service={service} onServiceChange={setService} />
          </div>
        </section>

        <section id="sobre" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 className="text-2xl font-extrabold tracking-tight text-primary md:text-4xl">
            Sobre o atendimento
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Victor Bispo é enfermeiro com atuação em Podiatria. Cada consulta une conhecimento
            clínico, segurança e um cuidado próximo, do início ao fim.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {ABOUT.map((item) => (
              <li key={item.title} className="flex gap-4 rounded-2xl bg-secondary/60 p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <item.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-primary">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <a
            href={CLINIC.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${outlineButton} mt-8 w-full sm:w-auto`}
          >
            <Instagram className="size-5 shrink-0" />
            Siga {CLINIC.instagramHandle} no Instagram
          </a>
        </section>

        <section id="localizacao" className="bg-secondary py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2 md:items-start">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-primary md:text-4xl">
                Localização e horários
              </h2>
              <div className="mt-6 rounded-2xl bg-primary p-5 text-primary-foreground shadow-soft">
                <p className="flex items-center gap-2 text-sm font-semibold opacity-80">
                  <Clock className="size-4 shrink-0" />
                  Horário de funcionamento
                </p>
                <p className="mt-1 text-xl leading-snug font-extrabold">{CLINIC.hours}</p>
              </div>
              <dl className="mt-6 space-y-5">
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <dt className="font-bold text-primary">Endereço</dt>
                    <dd className="text-foreground">
                      {CLINIC.addressLine1}
                      <br />
                      {CLINIC.addressLine2}
                    </dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <dt className="font-bold text-primary">Telefone / WhatsApp</dt>
                    <dd>
                      <a href={CLINIC.phoneHref} className="font-semibold underline underline-offset-4">
                        {CLINIC.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                  <MapPin className="size-5 shrink-0" />
                  Abrir no Google Maps
                </a>
                <a
                  href={CLINIC.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={waButton}
                >
                  <WhatsAppIcon className="size-5 shrink-0" />
                  Chamar no WhatsApp
                </a>
              </div>
            </div>
            <iframe
              title="Mapa do consultório na R. Padre Anchieta, 1256 - Mercês, Curitiba"
              src={MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full rounded-3xl border border-border shadow-soft md:h-full md:min-h-96"
            />
          </div>
        </section>
      </main>

      <footer className="bg-primary px-4 py-10 text-primary-foreground">
        <div className="mx-auto max-w-6xl">
          <p className="text-lg font-extrabold">Victor Bispo | Enfermeiro Podiatra</p>
          <p className="mt-2 text-sm opacity-80">
            {CLINIC.addressLine1}, {CLINIC.addressLine2}
          </p>
          <p className="mt-1 text-sm opacity-80">{CLINIC.hours}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <a href={CLINIC.phoneHref} className="underline underline-offset-4">
              {CLINIC.phoneDisplay}
            </a>
            <a
              href={CLINIC.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              {CLINIC.instagramHandle}
            </a>
          </div>
        </div>
      </footer>

      <a
        href={CLINIC.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp"
        className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-soft transition hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
