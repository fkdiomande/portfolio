import { clsx } from "clsx";

import airLiquide from "@/assets/companies/air-liquide.svg";
import deltaRm from "@/assets/companies/delta-rm.png";
import engie from "@/assets/companies/engie.svg";
import mata from "@/assets/companies/mata.svg";
import metaLogo from "@/assets/companies/meta.svg";
import ooneex from "@/assets/companies/ooneex.svg";
import wiztrust from "@/assets/companies/wiztrust.png";
import profileImage from "@/assets/franck-diomande.jpeg";
import githubIcon from "@/assets/social/github.svg";
import linkedinIcon from "@/assets/social/linkedin.svg";
import awsIcon from "@/assets/tech/expertise/aws.svg";
import cassandraIcon from "@/assets/tech/expertise/cassandra.svg";
import dockerIcon from "@/assets/tech/expertise/docker.svg";
import fastApiIcon from "@/assets/tech/expertise/fast-api.svg";
import kubernetesIcon from "@/assets/tech/expertise/kubernetes.svg";
import lancedbIcon from "@/assets/tech/expertise/lancedb.svg";
import langchainIcon from "@/assets/tech/expertise/langchain.svg";
import mongodbIcon from "@/assets/tech/expertise/mongodb.svg";
import nestIcon from "@/assets/tech/expertise/nest.js.svg";
import nodeIcon from "@/assets/tech/expertise/node.js.svg";
import openrouterIcon from "@/assets/tech/expertise/openrouter.svg";
import postgresIcon from "@/assets/tech/expertise/postgres.svg";
import pythonIcon from "@/assets/tech/expertise/python.svg";
import rabbitMqIcon from "@/assets/tech/expertise/rabbit-mq.svg";
import reactIcon from "@/assets/tech/expertise/react.svg";
import redisIcon from "@/assets/tech/expertise/redis.svg";
import tailwindIcon from "@/assets/tech/expertise/tailwindcss.svg";
import terraformIcon from "@/assets/tech/expertise/terraform.svg";
import typescriptIcon from "@/assets/tech/expertise/typescript.svg";
import { Avatar } from "@/components/ui/avatar/Avatar";
import { AvatarImage } from "@/components/ui/avatar/AvatarImage";
import { Button } from "@/components/ui/button/Button";
import { Card } from "@/components/ui/card/Card";
import { Chip } from "@/components/ui/chip/Chip";
import { Image } from "@/components/ui/image/Image";
import { H1 } from "@/components/ui/typography/H1";
import { Large } from "@/components/ui/typography/Large";
import { Lead } from "@/components/ui/typography/Lead";
import { Muted } from "@/components/ui/typography/Muted";
import { Small } from "@/components/ui/typography/Small";

const techCategories = [
  {
    label: "Frontend",
    icons: [
      { icon: typescriptIcon, name: "TypeScript" },
      { icon: reactIcon, name: "React" },
      { icon: tailwindIcon, name: "Tailwind CSS" },
    ],
  },
  {
    label: "Backend",
    icons: [
      { icon: nodeIcon, name: "Node.js" },
      { icon: nestIcon, name: "NestJS" },
      { icon: pythonIcon, name: "Python" },
      { icon: fastApiIcon, name: "FastAPI" },
    ],
  },
  {
    label: "Databases",
    icons: [
      { icon: postgresIcon, name: "PostgreSQL" },
      { icon: mongodbIcon, name: "MongoDB" },
      { icon: cassandraIcon, name: "Cassandra" },
      { icon: redisIcon, name: "Redis" },
      { icon: rabbitMqIcon, name: "RabbitMQ" },
    ],
  },
  {
    label: "DevOps",
    icons: [
      { icon: dockerIcon, name: "Docker" },
      { icon: kubernetesIcon, name: "Kubernetes" },
      { icon: awsIcon, name: "AWS" },
      { icon: terraformIcon, name: "Terraform" },
    ],
  },
  {
    label: "AI & Agent",
    icons: [
      { icon: langchainIcon, name: "LangChain" },
      { icon: lancedbIcon, name: "LanceDB" },
      { icon: openrouterIcon, name: "OpenRouter" },
    ],
  },
];

const experiences = [
  {
    logo: metaLogo,
    name: "Meta",
    field: "Social Media",
    description: "Operates Facebook, Instagram, and WhatsApp — social platforms used by billions worldwide.",
    url: "https://about.meta.com",
    logoClass: "h-5",
  },
  {
    logo: engie,
    name: "Engie",
    field: "Energy",
    description:
      "Energy group driving France's energy transition, from renewables and gas networks to energy supply and services.",
    url: "https://www.engie.fr",
  },
  {
    logo: airLiquide,
    name: "Air Liquide",
    field: "Industrial Gases",
    description: "World leader in gases, technologies, and services for industry and healthcare in 70+ countries.",
    url: "https://www.airliquide.com",
  },
  {
    logo: mata,
    name: "Mata Capital",
    field: "Real Estate",
    description: "Real estate investment manager with over €1.5bn in assets under management.",
    url: "https://www.matacapital.com",
  },
  {
    logo: ooneex,
    name: "Ooneex",
    field: "EdTech",
    description: "Medical study platform that turns lecture notes into smart, exam-ready flashcards.",
    url: "https://www.ooneex.com",
  },
  {
    logo: wiztrust,
    name: "Wiztrust",
    field: "Corporate Comms",
    description:
      "PR platform that lets corporate communication teams certify and distribute content on the blockchain.",
    url: "https://www.wiztrust.com",
  },
  {
    logo: deltaRm,
    name: "Delta RM",
    field: "Risk Management",
    description: "SaaS for enterprise risk, incidents, insurance, and internal control management.",
    url: "https://en.deltarm.com",
  },
];

const socials = [
  { icon: githubIcon, name: "GitHub", href: "https://github.com/fkdiomande" },
  { icon: linkedinIcon, name: "LinkedIn", href: "https://linkedin.com/in/fkdiomande" },
];

export const Hero = () => (
  <section id="top" data-slot="hero" className="hero-section relative min-h-screen overflow-hidden">
    {/* Animated gradient background */}
    <div className="absolute inset-0 -z-10 bg-background">
      <div className="absolute rounded-full blur-[80px] opacity-40 w-[600px] h-[600px] bg-primary-300 -top-[200px] -right-[100px]" />
      <div className="absolute rounded-full blur-[80px] opacity-40 w-[500px] h-[500px] bg-secondary-300 -bottom-[150px] -left-[100px]" />
      <div className="absolute rounded-full blur-[80px] opacity-20 w-[400px] h-[400px] bg-primary-400 top-[calc(50%-200px)] left-[calc(50%-200px)]" />
    </div>

    <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-12 flex flex-col gap-16">
      {/* Main hero content */}
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {/* Left: Text content */}
        <div className="hero-left flex-1 flex flex-col gap-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-3 self-center lg:self-start">
            <span className="relative flex h-3 w-3">
              <span className="relative inline-flex h-3 w-3 rounded-full bg-linear-to-br from-primary to-secondary" />
            </span>
            <span className="text-2xl font-black tracking-tight bg-[linear-gradient(135deg,var(--color-primary)_0%,var(--color-primary-500)_30%,var(--color-secondary)_70%,var(--color-secondary-400)_100%)] bg-clip-text text-transparent">
              14+
            </span>
            <Small className="tracking-wider uppercase text-muted-foreground">years crafting digital products</Small>
          </div>

          <div>
            <H1 className="hero-name text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-none">
              <span className="block">Franck</span>
              <span className="block uppercase bg-[linear-gradient(135deg,var(--color-primary)_0%,var(--color-primary-500)_30%,var(--color-secondary)_70%,var(--color-secondary-400)_100%)] bg-clip-text text-transparent">
                Diomande
              </span>
            </H1>
          </div>

          <Large className="text-lg sm:text-xl text-foreground/80">Lead Full-Stack Web Developer</Large>

          <Lead className="text-sm sm:text-base max-w-md mx-auto lg:mx-0 leading-relaxed">
            Taking ideas to production. I design, build, and ship end-to-end web applications with modern tools and best
            practices.
          </Lead>

          <div className="flex gap-3 justify-center lg:justify-start">
            <Button href="mailto:franck@ooneex.com" size="xl">
              Get in touch
            </Button>
            <Button href="/resume" variant="outline" size="xl">
              View Resume
            </Button>
          </div>

          <div className="flex gap-2 justify-center lg:justify-start">
            {socials.map(({ icon, name, href }) => (
              <Button
                key={name}
                href={href}
                variant="ghost"
                size="icon-sm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
              >
                <Image src={icon} alt={name} width={18} height={18} />
              </Button>
            ))}
          </div>
        </div>

        {/* Right: Avatar */}
        <div className="hero-right relative shrink-0">
          <div className="relative">
            {/* Glow ring behind avatar */}
            <div className="absolute inset-0 rounded-full bg-linear-to-br from-primary/30 via-secondary/20 to-primary/30 blur-2xl" />

            {/* Avatar */}
            <div className="relative flex items-center justify-center">
              <div className="relative rounded-full p-1 bg-[linear-gradient(135deg,var(--color-primary)_0%,var(--color-secondary)_50%,var(--color-primary)_100%)]">
                <Avatar size="xl" className="size-44! sm:size-48! lg:size-56! ring-2 ring-white/20">
                  <AvatarImage src={profileImage} alt="Franck Diomande" />
                </Avatar>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tech stack */}
      <div className="tech-stack flex flex-wrap justify-center gap-x-8 gap-y-5">
        {techCategories.map(({ label, icons }) => (
          <div key={label} className="flex flex-col items-start gap-2">
            <Muted className="text-2xs font-semibold tracking-widest opacity-60">{label}</Muted>
            <div className="flex items-center -space-x-2">
              {icons.map(({ icon, name }) => (
                <div
                  key={name}
                  className="group relative size-12 rounded-full border border-card-ring bg-card flex items-center justify-center shadow-none transition-all duration-300 hover:z-10 hover:scale-125 hover:-translate-y-1"
                  title={name}
                >
                  <Image src={icon} alt={name} width={24} height={24} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Experience */}
      <div className="experience-stack flex flex-col gap-4">
        <Muted className="text-2xs font-semibold tracking-widest opacity-60 text-center">
          Companies I've worked with
        </Muted>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map(({ logo, name, field, description, url, logoClass }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${name}`}
              className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              <Card hoverable size="sm" className="experience-card gap-3 h-full">
                <div className="flex items-start justify-between gap-3">
                  <div className={clsx("experience-logo flex h-7 items-center shrink-0", logoClass)}>
                    <Image src={logo} alt={name} className="h-full w-auto max-w-30 object-contain object-left" />
                  </div>
                  <Chip>{field}</Chip>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold leading-tight">{name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);
