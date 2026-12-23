import profileImage from "@/assets/franck-diomande.jpeg";
import emailIcon from "@/assets/social/email.svg";
import githubIcon from "@/assets/social/github.svg";
import linkedinIcon from "@/assets/social/linkedin.svg";
import tailwindIcon from "@/assets/tech/expertise/tailwindcss.svg";
import typescriptIcon from "@/assets/tech/expertise/typescript.svg";
import { Avatar } from "@/components/ui/avatar/Avatar";
import { AvatarImage } from "@/components/ui/avatar/AvatarImage";
import { Image } from "@/components/ui/image/Image";
import { Muted } from "@/components/ui/typography/Muted";
import { Small } from "@/components/ui/typography/Small";

const year = new Date().getFullYear();

const navLinks = [
  { label: "Skills", href: "#skills" },
  { label: "Frontend", href: "#frontend" },
  { label: "Backend", href: "#backend" },
  { label: "AI & Agents", href: "#ai" },
  { label: "DevOps", href: "#dev-ops" },
  { label: "Experiences", href: "#experiences" },
];

const socials = [
  { icon: githubIcon, name: "GitHub", href: "https://github.com/fkdiomande", handle: "@fkdiomande" },
  {
    icon: linkedinIcon,
    name: "LinkedIn",
    href: "https://linkedin.com/in/fkdiomande",
    handle: "in/fkdiomande",
  },
  { icon: emailIcon, name: "Email", href: "mailto:fkdiomande@icloud.com", handle: "fkdiomande@icloud.com" },
];

const builtWith = [
  { icon: typescriptIcon, name: "TypeScript" },
  { icon: tailwindIcon, name: "Tailwind CSS" },
];

export const Footer = () => (
  <footer data-slot="footer" className="footer-section relative overflow-hidden bg-[#0a0a12] text-white">
    {/* Top gradient border */}
    <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary to-transparent opacity-60" />

    {/* Background decorations */}
    <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:24px_24px] opacity-50" />
    <div className="absolute rounded-full blur-[130px] opacity-[0.25] pointer-events-none w-[600px] h-[600px] bg-primary -top-[250px] -left-[150px]" />
    <div className="absolute rounded-full blur-[130px] opacity-[0.20] pointer-events-none w-[500px] h-[500px] bg-secondary -bottom-[200px] -right-[100px]" />

    <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 sm:py-20">
      {/* Main grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">
        {/* Brand */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="relative rounded-full p-[2px] bg-linear-to-br from-primary to-secondary shrink-0">
              <Avatar size="md" className="size-12! ring-1 ring-white/10">
                <AvatarImage src={profileImage} alt="Franck DIOMANDE" />
              </Avatar>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-black text-lg tracking-tight leading-none">Franck DIOMANDE</span>
              <Small className="text-white/50 font-mono text-2xs tracking-wider">LEAD FULL-STACK WEB DEVELOPER</Small>
            </div>
          </div>
          <p className="text-sm text-white/60 leading-relaxed">
            Turning ideas into production-ready products with modern tools, clean architecture, and a lot of care for
            the details.
          </p>
        </div>

        {/* Navigation */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <Muted className="text-2xs font-semibold tracking-widest text-white/40 uppercase">Explore</Muted>
          <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="group inline-flex items-center gap-2 text-sm text-white/70 transition-colors duration-200 hover:text-white"
                >
                  <span className="size-1 rounded-full bg-white/20 group-hover:bg-secondary transition-colors duration-200" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <Muted className="text-2xs font-semibold tracking-widest text-white/40 uppercase">Let's connect</Muted>
          <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
            {socials.map(({ icon, name, href, handle }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-sm text-white/70 transition-colors duration-200 hover:text-white"
                  aria-label={name}
                >
                  <span className="flex items-center justify-center size-7 rounded-md bg-white/5 border border-white/10 transition-all duration-200 group-hover:bg-white/10 group-hover:border-white/20">
                    <Image
                      src={icon}
                      alt={name}
                      width={14}
                      height={14}
                      className="opacity-80 [filter:invert(1)_brightness(1.5)]"
                    />
                  </span>
                  <span className="font-mono text-xs truncate">{handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Terminal strip */}
      <div className="mb-10 rounded-lg border border-white/10 bg-black/40 backdrop-blur-sm overflow-hidden">
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-white/5 bg-white/[0.02]">
          <span className="size-2.5 rounded-full bg-red-400/70" />
          <span className="size-2.5 rounded-full bg-yellow-400/70" />
          <span className="size-2.5 rounded-full bg-green-400/70" />
          <Small className="ml-2 font-mono text-2xs text-white/40 tracking-wider">franck@portfolio ~ %</Small>
        </div>
        {/* Terminal body */}
        <div className="px-4 py-3 font-mono text-xs text-white/70 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-green-400">$</span>
          <span className="text-white/50">whoami</span>
          <span className="text-white/30">→</span>
          <span>passionate about</span>
          <span className="text-secondary">clean code</span>
          <span className="text-white/30">·</span>
          <span className="text-secondary">crafted UI</span>
          <span className="text-white/30">·</span>
          <span className="text-secondary">scalable systems</span>
          <span className="text-white/30">·</span>
          <span className="text-secondary">shipping fast</span>
          <span
            className="inline-block w-2 h-4 bg-white/80 ml-1 animate-[blink_1s_step-end_infinite]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Bottom strip */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-8 border-t border-white/10">
        <div className="flex flex-col gap-1">
          <Small className="text-xs text-white/50">© {year} Franck DIOMANDE.</Small>
          <div className="flex items-center gap-2">
            <Small className="text-2xs text-white/30 font-mono tracking-wider">BUILT WITH</Small>
            <div className="flex items-center gap-1.5">
              {builtWith.map(({ name }) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-white/10 bg-white/[0.02]"
                  title={name}
                >
                  <span className="font-mono text-[0.6rem] text-white/50">{name}</span>
                </span>
              ))}
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-white/10 bg-white/[0.02]">
                <span className="font-mono text-[0.6rem] text-white/50">Bun</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/10 bg-white/[0.03] transition-all duration-200 hover:bg-white/[0.08] hover:border-white/20"
            aria-label="Back to top"
          >
            <Small className="text-xs font-mono text-white/60 group-hover:text-white tracking-wider">BACK TO TOP</Small>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white/60 group-hover:text-white transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <path d="m5 12 7-7 7 7" />
              <path d="M12 19V5" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
);
