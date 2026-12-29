// The site's pages, rendered to static HTML at build time (src/render.tsx). Nothing here runs in
// the browser: the interactivity is plain HTML (popover), except a few lines for the highlights' arrows (RAIL_SCRIPT).
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { CSSProperties, ReactNode } from 'react'
import { Calculator, Disc3, Thermometer, icons, type LucideProps } from 'lucide-react'
import { extras, projects, type Card, type Chapter, type Extra, type Highlight, type Project, type Shot, type Stat } from './projects.ts'

// Rendered to inline SVG at build time, so the icons cost no JavaScript.
const ICONS: Record<Extra['icon'], (props: LucideProps) => ReactNode> = { weight: BathroomScale, calculator: Calculator, disc: Disc3, thermometer: Thermometer }

/** Lucide has no bathroom scale, so this one is drawn in the same style. */
function BathroomScale({ size = 24, strokeWidth = 2, ...rest }: LucideProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8.5 9.5a5 5 0 0 1 7 0" />
      <path d="m12 10.5 1.2-1.7" />
    </svg>
  )
}

const SITE = 'https://larsabrasha.com'

function accentStyle(p: Project) {
  return {
    '--accent-light': p.accent,
    '--accent-dark': p.accentDark,
    '--soft-light': p.soft,
    '--soft-dark': p.softDark,
    '--highlight-light': p.highlight ?? p.accent,
    '--highlight-dark': p.highlightDark ?? p.accentDark,
  } as CSSProperties
}

function Document(props: { title: string; description: string; path: string; image: string; children: ReactNode }) {
  return (
    <html lang="sv">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{props.title}</title>
        <meta name="description" content={props.description} />
        <meta name="theme-color" content="#f2f1ee" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#171614" media="(prefers-color-scheme: dark)" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="canonical" href={SITE + props.path} />
        <meta property="og:title" content={props.title} />
        <meta property="og:description" content={props.description} />
        <meta property="og:image" content={SITE + props.image} />
        <meta property="og:url" content={SITE + props.path} />
        <meta property="og:locale" content="sv_SE" />
        <link rel="stylesheet" href="/src/style.css" />
      </head>
      <body className="bg-canvas text-ink antialiased">{props.children}</body>
    </html>
  )
}

function Header({ back }: { back?: boolean }) {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
      <a href="/" className="flex items-center gap-3 font-semibold tracking-tight">
        <img src="/profile_150.jpeg" srcSet="/profile_150.jpeg 1x, /profile_300.jpeg 2x" width={36} height={36} alt="" className="rounded-full" />
        Lars Arvidsson
      </a>
      {back ? (
        <a href="/#projekt" className="text-sm text-muted hover:text-ink">
          ← Alla projekt
        </a>
      ) : (
        <SocialLinks className="hidden sm:flex" />
      )}
    </header>
  )
}

function SocialLinks({ className = '' }: { className?: string }) {
  const links = [
    ['GitHub', 'https://github.com/larsabrasha'],
    ['LinkedIn', 'https://www.linkedin.com/in/larsarvidsson'],
  ]
  return (
    <nav className={`flex gap-5 text-sm text-muted ${className}`}>
      {links.map(([label, href]) => (
        <a key={label} href={href} rel="me" className="hover:text-ink">
          {label}
        </a>
      ))}
    </nav>
  )
}

function Footer() {
  return (
    <footer className="mx-auto mt-24 flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-line px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
      <p>© Lars Arvidsson</p>
      <SocialLinks />
    </footer>
  )
}

/** The dark-mode version of a screenshot, if there is one: the same name ending in -dark. Runs at build time, from the repo root. */
function darkSrc(shot: Shot) {
  const src = shot.src.replace(/\.webp$/, '-dark.webp')
  return existsSync(join(process.cwd(), 'public', src)) ? src : undefined
}

function Picture({ shot, eager = false, className, style }: { shot: Shot; eager?: boolean; className: string; style?: CSSProperties }) {
  const dark = darkSrc(shot)
  return (
    <picture>
      {dark && <source media="(prefers-color-scheme: dark)" srcSet={dark} />}
      <img
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.caption}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className={className}
        style={style}
      />
    </picture>
  )
}

/** A screenshot in a browser window, a phone or a tablet. Device corners and bezels are in % of the size, so they look
 * the same small or large. Bezels follow the real devices: iPhone 18 Pro (71.9 x 150 mm, screen 66.6 x 144.8 mm, so a
 * 2.65 mm bezel) and iPad Pro 11" M5 (249.7 x 177.5 mm, screen 232.8 x 160.5 mm, so an 8.5 mm bezel). */
function Frame({ shot, eager, big = false, bare = false }: { shot: Shot; eager?: boolean; big?: boolean; bare?: boolean }) {
  const shadow = big ? 'card-shadow' : 'shadow-frame'
  if (shot.frame === 'phone')
    return (
      // The outer box sets the phone's width; the bezel's % padding is then a share of the phone, not of the page.
      <div className="mx-auto max-w-[17rem]">
        <div className={`device rounded-[16.6%/8%] p-[3.7%] ${shadow}`}>
          <div className="overflow-hidden rounded-[14%/6.4%]">
            <Picture shot={shot} eager={eager} className="block h-auto w-full" />
          </div>
        </div>
      </div>
    )
  if (shot.frame === 'tablet')
    return (
      <div>
        <div className={`device rounded-[5.4%/7.6%] p-[3.4%] ${shadow}`}>
          <div className="overflow-hidden rounded-[2.1%/3.1%]">
            <Picture shot={shot} eager={eager} className="block h-auto w-full" />
          </div>
        </div>
      </div>
    )
  return (
    <div className={`overflow-hidden rounded-[1.2%/1.9%] border border-line bg-panel ${shadow}`}>
      {/* The title bar scales with the window: 2.4 % of its width high, like a real macOS window. Left out when bare. */}
      <div className={bare ? 'hidden' : 'flex items-center gap-[0.6%] border-b border-line px-[1.2%] py-[0.75%]'} aria-hidden="true">
        <span className="aspect-square w-[0.9%] rounded-full bg-line" />
        <span className="aspect-square w-[0.9%] rounded-full bg-line" />
        <span className="aspect-square w-[0.9%] rounded-full bg-line" />
      </div>
      <Picture shot={shot} eager={eager} className="block h-auto w-full" />
    </div>
  )
}

/** A framed screenshot with a caption and a popover that shows it large. */
function Zoomable({ shot, id, eager, caption = true, big = false }: { shot: Shot; id: string; eager?: boolean; caption?: boolean; big?: boolean }) {
  return (
    <figure className="group">
      <button
        type="button"
        popoverTarget={id}
        className="block w-full cursor-zoom-in text-left transition duration-300 group-hover:-translate-y-1"
        aria-label={`Visa större: ${shot.caption}`}
      >
        <Frame shot={shot} eager={eager} big={big} />
      </button>
      {caption && <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>}
      <div id={id} popover="auto" className="lightbox">
        <button type="button" popoverTarget={id} popoverTargetAction="hide" className="block cursor-zoom-out" aria-label="Stäng">
          <Picture shot={shot} className="lightbox-img" />
        </button>
        <p className="mt-3 text-center text-sm text-white/80">{shot.caption}</p>
      </div>
    </figure>
  )
}

function Buttons({ p }: { p: Project }) {
  const base = 'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition'
  return (
    <div className="flex flex-wrap gap-3">
      {p.live && (
        <a href={p.live.href} className={`${base} bg-button text-on-button ring-white/15 hover:opacity-90 dark:ring-1`}>
          {p.live.label} <span aria-hidden="true">↗</span>
        </a>
      )}
      {p.code && (
        <a href={p.code} className={`${base} bg-panel ring-1 ring-line hover:ring-accent`}>
          Koden på GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  )
}

/** The project's name, or its logo when it has one. Hovstaspelet's is the game's own: Hovsta white, spelet yellow, a dark green edge. */
function Name({ p }: { p: Project }) {
  if (p.logo !== 'hovstaspelet') return p.name
  return (
    <span className="hovsta-logo" role="img" aria-label={p.name}>
      <span>Hovsta</span>
      <span>spelet</span>
    </span>
  )
}

/** One project on the start page: a card with text on one side and the screenshot on the other. */
function Showcase({ p, index }: { p: Project; index: number }) {
  const cover = p.shots[0]
  const phones = p.shots.filter((s) => s.frame === 'phone')
  const flip = index % 2 === 1
  const pill = 'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition'
  const secondary = p.live ? { href: p.live.href, label: 'Öppna' } : p.code ? { href: p.code, label: 'Koden' } : undefined
  return (
    <section id={p.id} style={accentStyle(p)} className="reveal mx-auto max-w-6xl px-5 sm:px-8">
      <div className="card-shadow grid items-center gap-10 rounded-[2rem] bg-soft p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
        <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
          <h2 className="text-base font-semibold text-accent">
            <Name p={p} />
          </h2>
          <p className="mt-2 text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">{p.headline}</p>
          <p className="mt-5 text-lg leading-relaxed text-muted">{p.line}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`/projekt/${p.id}/`} className={`${pill} bg-button text-on-button ring-white/15 hover:opacity-90 dark:ring-1`}>
              Läs mer <span aria-hidden="true">→</span>
            </a>
            {secondary && (
              <a href={secondary.href} className={`${pill} bg-panel ring-1 ring-line hover:ring-accent`}>
                {secondary.label} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
        <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
          <a href={`/projekt/${p.id}/`} className="block transition duration-300 hover:-translate-y-1" aria-label={`Mer om ${p.name}`} tabIndex={-1}>
            {cover?.frame === 'phone' && phones.length >= 2 ? (
              <div className="flex justify-center gap-5 sm:gap-8">
                {phones.slice(0, 2).map((shot, n) => (
                  <div key={shot.src} className={`w-1/2 max-w-[15rem] ${n === 1 ? 'mt-10' : ''}`}>
                    <Frame shot={shot} eager={index === 0} />
                  </div>
                ))}
              </div>
            ) : (
              cover && <Frame shot={cover} eager={index === 0} bare />
            )}
          </a>
        </div>
      </div>
    </section>
  )
}

function ExtraIcon({ icon }: { icon: Extra['icon'] }) {
  const Icon = ICONS[icon]
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-canvas text-ink ring-1 ring-line">
      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
    </span>
  )
}

export function Home() {
  return (
    <Document
      title="Lars Arvidsson – projekt"
      description="Saker jag har byggt på fritiden: ett äventyrsspel om Hovsta, en 3D-app för möbelsnickeri, en pralinbutik, en pianoapp, en musikspelare, ett presentationsprogram för kyrkor och en träningslogg."
      path="/"
      image="/bilder/bygg/01-start.webp"
    >
      <Header />
      <main>
        <section className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
          <h1 className="hero-in max-w-4xl text-5xl leading-[1.02] font-bold tracking-tight sm:text-7xl">Lite saker jag har byggt.</h1>
          <p className="hero-in mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Jag tycker om att skapa saker. Numera kommer jag med idéer och instruktioner, och sedan kodar Claude.{' '}
            <TextLink href="/ai/">Så går det till</TextLink>
          </p>
        </section>
        <h2 id="projekt" className="sr-only">
          Projekt
        </h2>
        <div className="flex flex-col gap-14 sm:gap-20">
          {projects.map((p, i) => (
            <Showcase key={p.id} p={p} index={i} />
          ))}
        </div>
        <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Mindre projekt</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {extras.map((e) => (
              <li key={e.name} className="reveal">
                <a href={e.href} className="group flex h-full flex-col rounded-2xl border border-line bg-panel p-6 transition hover:-translate-y-1 hover:border-ink/30">
                  <span className="flex items-center justify-between gap-3 font-semibold tracking-tight">
                    <span className="flex items-center gap-3">
                      <ExtraIcon icon={e.icon} />
                      {e.name}
                    </span>
                    {e.href && (
                      <span className="text-muted transition group-hover:text-ink" aria-hidden="true">
                        ↗
                      </span>
                    )}
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{e.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </Document>
  )
}

/** A link inside running text. */
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-ink underline decoration-ink/30 underline-offset-4 transition hover:decoration-ink">
      {children}
    </a>
  )
}

/** The steps on the AI page, in order. The prompts are Lars's own, from real chats. */
const AI_STEPS: { title: string; text: ReactNode; prompts: string[]; shot?: Shot }[] = [
  {
    title: 'Jag säger vad jag vill',
    text: 'Det räcker ofta med en mening. Ibland är det en skärmbild på något som ser fel ut.',
    prompts: [
      'Vi borde lägga till en sida om min musikspelare på min hemsida.',
      'Man ska kunna spela på fler Sonos-högtalare samtidigt.',
      'När man sveper bakåt så sveps det två gånger, typ.',
    ],
  },
  {
    title: 'En bot tar emot',
    text: 'Jag har en bot för varje område, till och med för altanen jag planerar. Den minns vad jag har bestämt, startar nya agenter själv och pratar med dem medan de jobbar. När jag behöver svara eller förtydliga något säger den till.',
    prompts: ['Gör först en plan för det vi ska bygga, så jag kan tycka till innan vi kommit för långt.'],
  },
  {
    title: 'En annan agent bygger',
    text: 'Den jobbar i en egen kopia av koden, så flera kan hålla på samtidigt utan att krocka. Den kör testerna och öppnar sidan i en webbläsare innan den säger att den är klar.',
    prompts: [
      'Testkör det här med olika hattar, alltså olika synsätt, och se om du hittar några konstiga hinder.',
      'Testa med väldigt låg volym, för vi sover nu.',
    ],
  },
  {
    title: 'Jag tittar och bestämmer',
    text: 'Jag läser mindre kod än förr. I stället vill jag se att det fungerar, och få veta vad som inte är testat. Sedan säger jag ja, nej eller "tona ner det där".',
    prompts: ['Det ska vara smooooth.', 'Hur hade Apple gjort? Har du några förslag?', 'Strunta i det med låsskärmen. Det verkar inte funka så bra.'],
  },
  {
    title: 'Det publiceras',
    text: (
      <>
        <TextLink href="/projekt/larsmusic/">Min musikspelare</TextLink> fick över 130 ändringar på en vecka på det sättet.
      </>
    ),
    prompts: ['Merga när den är klar.', 'Något som väntar på mig?'],
    shot: projects.find((p) => p.id === 'larsmusic')?.shots.find((s) => s.src.includes('06-hogtalare-mobil')),
  },
]

/** The AI page's one accent colour, for the diagram. --soft stays the site's own. */
const AI_ACCENT = {
  '--accent-light': '#0b6a62',
  '--accent-dark': '#5fc4b8',
  '--soft-light': '#e8e5df',
  '--soft-dark': '#22201d',
} as CSSProperties

/** A box in the flow diagram, centred on x, y. */
function FlowNode({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="18" className="fill-panel stroke-line dark:fill-line" />
      <text x={x} y={y} dy="0.35em" textAnchor="middle" className="fill-ink text-[20px] font-semibold">
        {label}
      </text>
    </>
  )
}

/** An arrow in the flow diagram. The heads are open, like the icons'. */
function FlowArrow({ d, head, both = false, accent = false }: { d: string; head: string; both?: boolean; accent?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      strokeWidth="1.75"
      strokeLinecap="round"
      className={accent ? 'stroke-accent' : 'stroke-muted'}
      markerEnd={`url(#${head})`}
      markerStart={both ? `url(#${head})` : undefined}
    />
  )
}

/** Each drawing has its own arrowheads: a marker inside a hidden svg does not draw. */
function FlowHeads({ id }: { id: string }) {
  return (
    <defs>
      {[id, `${id}-accent`].map((name) => (
        <marker key={name} id={name} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
          <path
            d="M3 1 8.5 5 3 9"
            fill="none"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={name === id ? 'stroke-muted' : 'stroke-accent'}
          />
        </marker>
      ))}
    </defs>
  )
}

/** Who talks to whom: Lars, the bot and the agents. Drawn lying down on wide screens and standing on narrow ones. */
function FlowDiagram() {
  return (
    <div
      role="img"
      aria-label="Bild av flödet: Jag säger till boten vad jag vill, och boten kommer tillbaka med frågor och resultat. Boten och tre agenter pratar med varandra."
      className="rounded-[1.75rem] bg-soft px-5 py-8 md:p-10"
    >
      <svg viewBox="0 0 760 270" className="mx-auto hidden w-full max-w-3xl md:block" aria-hidden="true">
        <FlowHeads id="pil" />
        <FlowArrow d="M140 123H308" head="pil" />
        <text x="224" y="108" textAnchor="middle" className="fill-muted text-[16px]">
          vad jag vill
        </text>
        <FlowArrow d="M308 147H140" head="pil-accent" accent />
        <text x="224" y="173" textAnchor="middle" className="fill-accent text-[16px]">
          frågor och resultat
        </text>
        <FlowArrow d="M468 117C550 117 538 35 620 35" head="pil" both />
        <FlowArrow d="M468 135H620" head="pil" both />
        <FlowArrow d="M468 153C550 153 538 235 620 235" head="pil" both />
        <FlowNode x={66} y={135} w={130} h={72} label="Jag" />
        <FlowNode x={388} y={135} w={140} h={72} label="Boten" />
        {[35, 135, 235].map((y) => (
          <FlowNode key={y} x={694} y={y} w={130} h={64} label="Agent" />
        ))}
      </svg>
      <svg viewBox="0 0 320 404" className="mx-auto w-full max-w-xs md:hidden" aria-hidden="true">
        <FlowHeads id="pil-ner" />
        <FlowArrow d="M146 74V164" head="pil-ner" />
        <text x="130" y="125" textAnchor="end" className="fill-muted text-[18px]">
          vad jag vill
        </text>
        <FlowArrow d="M174 164V74" head="pil-ner-accent" accent />
        <text x="190" y="114" className="fill-accent text-[18px]">
          frågor och
          <tspan x="190" dy="22">
            resultat
          </tspan>
        </text>
        <FlowArrow d="M140 248C140 298 50 282 50 334" head="pil-ner" both />
        <FlowArrow d="M160 248V334" head="pil-ner" both />
        <FlowArrow d="M180 248C180 298 270 282 270 334" head="pil-ner" both />
        <FlowNode x={160} y={33} w={140} h={64} label="Jag" />
        <FlowNode x={160} y={206} w={140} h={64} label="Boten" />
        {[50, 160, 270].map((x) => (
          <FlowNode key={x} x={x} y={373} w={96} h={58} label="Agent" />
        ))}
      </svg>
    </div>
  )
}

/** How Lars works with AI: a picture of the flow, the steps as a numbered flow, then what he uses and what he keeps for himself. */
export function AiPage() {
  return (
    <Document
      title="Jag har idéerna. Claude kodar. · Lars Arvidsson"
      description="Förr skrev jag koden själv. Nu säger jag vad jag vill ha, tittar på resultatet och säger vad som ska ändras."
      path="/ai/"
      image="/bilder/larsmusic/01-hem.webp"
    >
      <Header back />
      <main>
        <section className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-16">
          <h1 className="hero-in max-w-4xl text-5xl leading-[1.04] font-bold tracking-tight text-balance sm:text-7xl">Jag har idéerna. Claude kodar.</h1>
          <p className="hero-in mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Förr skrev jag koden själv. Nu säger jag vad jag vill ha, tittar på resultatet och säger vad som ska ändras.
          </p>
        </section>

        <section className="mx-auto mt-12 max-w-6xl px-5 sm:mt-16 sm:px-8" style={AI_ACCENT}>
          <FlowDiagram />
        </section>

        <ol className="mx-auto mt-16 max-w-6xl px-5 sm:mt-20 sm:px-8">
          {AI_STEPS.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-12 last:pb-0 sm:gap-8 sm:pb-16">
              {/* The line down to the next number. */}
              {i < AI_STEPS.length - 1 && <span className="absolute top-11 bottom-0 left-[calc(1.375rem-0.5px)] w-px bg-line" aria-hidden="true" />}
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-panel font-semibold ring-1 ring-line">{i + 1}</span>
              <div className="reveal min-w-0 flex-1 pt-1.5 lg:grid lg:grid-cols-[20rem_1fr] lg:gap-8">
                <h2 className="text-2xl leading-tight font-bold tracking-tight">{step.title}</h2>
                <div className="mt-3 max-w-2xl sm:flex sm:items-start sm:gap-10 lg:mt-0">
                  <div className="min-w-0 flex-1">
                    <p className="text-lg leading-relaxed text-muted">{step.text}</p>
                    {/* What Lars writes, as small chat bubbles. */}
                    <ul className="mt-5 flex flex-col items-start gap-2">
                      {step.prompts.map((prompt) => (
                        <li key={prompt}>
                          <blockquote className="rounded-2xl rounded-bl-sm bg-soft px-4 py-2 text-[0.9375rem] leading-snug text-pretty ring-line dark:ring-1">{prompt}</blockquote>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {step.shot && (
                    <div className="mt-8 w-40 shrink-0 sm:mt-1">
                      <Frame shot={step.shot} />
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
          <h2 className="text-3xl font-bold tracking-tight">Det här använder jag just nu</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            <TextLink href="https://orca.dev/">Orca</TextLink>, en app där flera agenter kan jobba samtidigt. Jag har den på datorn och i telefonen, så jag kan
            svara och bestämma var jag än är. Agenterna är <TextLink href="https://claude.com/product/claude-code">Claude Code</TextLink> med modellen Opus 5.6.
          </p>
          <p className="mt-4 text-sm text-muted">December 2026</p>
        </section>

        <section className="mx-auto mt-20 grid max-w-6xl gap-5 px-5 sm:px-8 lg:grid-cols-2">
          <div className="reveal rounded-[1.75rem] bg-soft p-7 sm:p-10">
            <h2 className="text-3xl font-bold tracking-tight">Det jag inte lämnar ifrån mig</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/85">Vad som ska byggas, hur det ska kännas och när det är bra nog.</p>
          </div>
          <div className="reveal rounded-[1.75rem] bg-soft p-7 sm:p-10">
            <h2 className="text-3xl font-bold tracking-tight">Det går inte alltid rätt</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/85">
              Claude gissar ibland. När musikspelaren skulle likna Apple Music blev en knapp fel, tills jag skickade en skärmbild på hur den ska se ut. Därför ber jag
              alltid att få veta vad som är osäkert.
            </p>
          </div>
        </section>

        <p className="mx-auto mt-16 max-w-6xl px-5 text-muted sm:px-8">
          <span className="block max-w-2xl leading-relaxed">
            Jag använder AI på jobbet också. Den här sidan är gjord på samma sätt som allt annat här: jag bad om den, och Claude skrev den.
          </span>
        </p>
      </main>
      <Footer />
    </Document>
  )
}

/** The two players as one product shot: a big iPad with the iPhone in front of its lower right corner.
 * The spectator's Mac gets its own small row below. */
function Devices({ shots }: { shots: Shot[] }) {
  const mac = shots.find((s) => s.frame === 'browser')
  const pad = shots.find((s) => s.frame === 'tablet')
  const phone = shots.find((s) => s.frame === 'phone')
  const id = (s: Shot) => `enhet-${shots.indexOf(s)}`
  if (!mac || !pad || !phone)
    return (
      <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-8">
        {shots.map((s) => (
          <Zoomable key={s.src} shot={s} id={id(s)} />
        ))}
      </div>
    )
  return (
    <div className="mt-10">
      <figure>
        {/* Real sizes: an iPhone 18 Pro is 71.9 mm wide, an 11-inch iPad Pro 249.7 mm in landscape, so 29 %. */}
        <div className="relative mx-auto max-w-4xl pb-[70%]">
          <div className="absolute top-0 left-[3%] w-[80%]">
            <Zoomable shot={pad} id={id(pad)} caption={false} />
          </div>
          <div className="absolute right-[3%] bottom-0 w-[23%]">
            <Zoomable shot={phone} id={id(phone)} caption={false} />
          </div>
        </div>
        <figcaption className="mt-6 text-center text-sm text-muted">
          {pad.caption} · {phone.caption}
        </figcaption>
      </figure>
      <div className="mx-auto mt-14 flex max-w-4xl flex-col items-center gap-6 sm:flex-row sm:gap-10">
        <div className="w-full max-w-xs sm:w-[42%] sm:max-w-none">
          <Zoomable shot={mac} id={id(mac)} caption={false} />
        </div>
        <div className="sm:flex-1">
          <h3 className="text-xl font-semibold tracking-tight">Fler kan titta på.</h3>
          <p className="mt-2 leading-relaxed text-muted">{mac.caption}</p>
        </div>
      </div>
    </div>
  )
}

/** A grid of cards with an icon, a title and a short text, e.g. the fun parts under the hood. */
function Cards({ title, text, cards }: { title: string; text?: string; cards: Card[] }) {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-5 sm:px-8">
      <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
      {text && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{text}</p>}
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {cards.map((c) => {
          const Icon = icons[c.icon]
          return (
            <div key={c.title} className="reveal rounded-2xl bg-soft p-6 sm:p-8">
              <span className="grid size-11 place-items-center rounded-xl bg-panel text-accent ring-1 ring-line">
                <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/85">{c.text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

// The site's only script: the arrows under the highlights. Touch screens swipe the row as it is.
const RAIL_SCRIPT = `(() => {
  const nav = document.currentScript.previousElementSibling
  const rail = nav.previousElementSibling
  const [prev, next] = nav.querySelectorAll('button')
  const update = () => {
    prev.disabled = rail.scrollLeft < 4
    next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4
  }
  nav.addEventListener('click', (e) => {
    const step = e.target.closest('button')?.dataset.step
    const [a, b] = rail.querySelectorAll('li')
    if (step) rail.scrollBy({ left: step * (b.offsetLeft - a.offsetLeft), behavior: 'smooth' })
  })
  rail.addEventListener('scroll', update, { passive: true })
  update()
})()`

/** Apple-style "Get the highlights": large tiles in a row that scrolls sideways and snaps. Touch, the trackpad and
 * the arrow keys (the row takes focus) move it, and so do the round arrows under it (RAIL_SCRIPT). */
function Highlights({ items }: { items: Highlight[] }) {
  return (
    <section className="mt-20" aria-labelledby="hojdpunkter">
      <h2 id="hojdpunkter" className="mx-auto max-w-6xl px-5 text-3xl font-bold tracking-tight sm:px-8 sm:text-4xl">
        Höjdpunkter
      </h2>
      <div className="rail mt-8" tabIndex={0} role="region" aria-label="Höjdpunkter, bläddra åt sidan">
        <ul className="rail-list">
        {items.map(({ shot, text, focus }) => (
          <li key={shot.src} className="rail-tile relative flex flex-col overflow-hidden rounded-[1.75rem] bg-soft">
            <p className="relative z-10 p-7 pb-0 text-xl leading-snug font-semibold tracking-tight sm:p-9 sm:pb-0 sm:text-2xl">{text}</p>
            {shot.frame === 'phone' ? (
              // A phone peeks up from the bottom of the tile, like a product shot.
              <div className="mt-7 flex-1 overflow-hidden">
                <div className="mx-auto w-[62%] max-w-[17rem]">
                  <div className="device rounded-[16.6%/8%] p-[3.7%]">
                    <div className="overflow-hidden rounded-[14%/6.4%]">
                      <Picture shot={shot} className="block h-auto w-full" />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-7 min-h-0 flex-1">
                <Picture shot={shot} className="block size-full object-cover" style={{ objectPosition: focus ?? 'center' }} />
              </div>
            )}
          </li>
        ))}
        </ul>
      </div>
      <div className="rail-nav mx-auto max-w-6xl px-5 sm:px-8">
        <button type="button" data-step="-1" aria-label="Föregående">
          ‹
        </button>
        <button type="button" data-step="1" aria-label="Nästa">
          ›
        </button>
      </div>
      <script dangerouslySetInnerHTML={{ __html: RAIL_SCRIPT }} />
    </section>
  )
}

/** A row of big numbers, like the stats on Apple's product pages. */
function Stats({ items }: { items: Stat[] }) {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-5 sm:px-8" aria-label="Siffror">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-y border-line py-12 lg:grid-cols-4">
        {items.map((s) => (
          <div key={s.label} className="reveal flex flex-col">
            <dt className="order-2 mt-2 text-base leading-snug text-muted">{s.label}</dt>
            <dd className="order-1 text-5xl font-bold tracking-tight text-highlight sm:text-6xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** A tile with an icon, a title and one short line. A tap on it (or on Läs mer) opens it in place and the full text
 * slides out under the short line, after a thin rule: plain <details>, no JavaScript. */
function Tile({ card }: { card: Card }) {
  const Icon = icons[card.icon]
  const head = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-panel text-accent ring-1 ring-line">
        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-xl font-semibold tracking-tight">{card.title}</h3>
    </>
  )
  if (!card.short)
    return (
      <li className="reveal flex flex-col rounded-[1.75rem] bg-soft p-7 sm:min-h-62 sm:p-8">
        {head}
        <p className="mt-2 leading-relaxed text-ink/85">{card.text}</p>
      </li>
    )
  return (
    <li className="reveal">
      <details className="tile relative rounded-[1.75rem] bg-soft sm:min-h-62">
        <summary className="flex cursor-pointer list-none flex-col rounded-[1.75rem] p-7 pb-5 sm:p-8 sm:pb-5">
          {head}
          <span className="mt-2 block leading-relaxed text-ink/85">{card.short}</span>
          <span className="tile-more mt-4 inline-flex items-center gap-1 self-start font-medium text-accent">
            <span className="tile-more-closed">Läs mer</span>
            <span className="tile-more-open">Visa mindre</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </summary>
        <div className="px-7 pb-7 sm:px-8 sm:pb-8">
          <p className="border-t border-ink/12 pt-5 leading-relaxed text-ink/85">{card.text}</p>
        </div>
      </details>
    </li>
  )
}

function ChapterSection({ chapter, shotId }: { chapter: Chapter; shotId: string }) {
  return (
    <section id={chapter.id} className="mx-auto mt-28 max-w-6xl px-5 sm:px-8" aria-labelledby={`${chapter.id}-rubrik`}>
      <h2 id={`${chapter.id}-rubrik`} className="text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl">
        {chapter.title}
      </h2>
      <p className="mt-4 max-w-2xl text-xl leading-relaxed text-muted">{chapter.intro}</p>
      {chapter.shot && (
        <div className="reveal mt-10">
          <Zoomable shot={chapter.shot} id={shotId} caption={false} big />
        </div>
      )}
      <ul className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {chapter.cards.map((c) => (
          <Tile key={c.title} card={c} />
        ))}
      </ul>
    </section>
  )
}

export function ProjectPage({ p }: { p: Project }) {
  const i = projects.indexOf(p)
  const next = projects[(i + 1) % projects.length]!
  const [cover, ...others] = p.shots
  // Shots already shown in the highlights or a chapter are not shown again under Fler bilder.
  const used = new Set([...(p.highlights ?? []).map((h) => h.shot.src), ...(p.chapters ?? []).flatMap((c) => (c.shot ? [c.shot.src] : []))])
  const rest = others.filter((s) => !used.has(s.src))
  const wide = rest.filter((s) => s.frame === 'browser')
  const phones = rest.filter((s) => s.frame === 'phone')
  const nextCover = next.shots[0]
  return (
    <Document title={`${p.name} – ${p.headline} · Lars Arvidsson`} description={p.summary} path={`/projekt/${p.id}/`} image={cover?.src ?? '/bilder/bygg/01-start.webp'}>
      <div style={accentStyle(p)}>
        <Header back />
        <main>
          <section className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-16">
            <p className="hero-in text-lg font-semibold text-accent">
              <Name p={p} />
            </p>
            <h1 className="hero-in mt-2 max-w-4xl text-5xl leading-[1.04] font-bold tracking-tight sm:text-7xl">{p.headline}</h1>
            <p className="hero-in mt-5 max-w-2xl text-xl leading-relaxed text-muted">{p.line}</p>
            {(p.live || p.code) && (
              <div className="hero-in mt-8">
                <Buttons p={p} />
              </div>
            )}
          </section>

          {cover && (
            <section className="mx-auto mt-14 max-w-6xl px-5 sm:px-8">
              <Zoomable shot={cover} id="bild-0" eager caption={false} big />
            </section>
          )}

          <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
              {p.about.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </section>

          {p.highlights && <Highlights items={p.highlights} />}

          {p.stats && <Stats items={p.stats} />}
          {p.chapters?.map((c, n) => (
            <ChapterSection key={c.id} chapter={c} shotId={`kapitel-${n}`} />
          ))}
          {p.cool && <Cards title="Det roliga under huven" cards={p.cool} />}

          {p.trio && (
            <section className="mx-auto mt-20 max-w-6xl px-5 sm:px-8">
              <div className="card-shadow rounded-[2rem] bg-soft px-5 py-10 sm:p-14">
                <h2 className="text-3xl font-bold tracking-tight">{p.trio.title}</h2>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{p.trio.text}</p>
                <Devices shots={p.trio.shots} />
              </div>
            </section>
          )}

          {rest.length > 0 && (
            <section className="mx-auto mt-20 max-w-6xl px-5 sm:px-8">
              <h2 className="text-3xl font-bold tracking-tight">Fler bilder</h2>
              {wide.length > 0 && (
                <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
                  {wide.map((shot) => (
                    <div key={shot.src} className="reveal">
                      <Zoomable shot={shot} id={`bild-${p.shots.indexOf(shot)}`} />
                    </div>
                  ))}
                </div>
              )}
              {phones.length > 0 && (
                <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-12">
                  {phones.map((shot) => (
                    <div key={shot.src} className="reveal w-[17rem] max-w-full">
                      <Zoomable shot={shot} id={`bild-${p.shots.indexOf(shot)}`} />
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
            <p className="text-sm text-muted">Byggt med {p.tech.join(', ')}.</p>
          </section>

          <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
            <a href={`/projekt/${next.id}/`} style={accentStyle(next)} className="card-shadow group grid items-center gap-8 overflow-hidden rounded-[2rem] bg-soft p-8 transition hover:-translate-y-1 sm:grid-cols-2 sm:p-12">
              <span>
                <span className="text-base font-semibold text-accent">Nästa: {next.name}</span>
                <span className="mt-2 block text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{next.headline}</span>
                <span className="mt-4 inline-block text-2xl text-accent transition group-hover:translate-x-2" aria-hidden="true">
                  →
                </span>
              </span>
              {nextCover && (
                <span className={`block ${nextCover.frame === 'phone' ? 'mx-auto w-40' : ''}`}>
                  <Frame shot={nextCover} />
                </span>
              )}
            </a>
          </section>
        </main>
        <Footer />
      </div>
    </Document>
  )
}
