import figmaIcon from "@/assets/tech/expertise/figma.svg";
import jiraIcon from "@/assets/tech/expertise/jira.svg";
import linearIcon from "@/assets/tech/expertise/linear.svg";
import notionIcon from "@/assets/tech/expertise/notion.svg";
import sketchIcon from "@/assets/tech/expertise/sketch.svg";
import { Image } from "@/components/ui/image/Image";
import { H2 } from "@/components/ui/typography/H2";
import { Muted } from "@/components/ui/typography/Muted";

const description =
  "I am a dedicated professional known for my proficiency in a diverse array of tools such as Figma, Sketch, Jira, Notion, and Linear. Beyond technical expertise, my strength lies in my soft skills, which significantly impact my work:";

const skills = [
  {
    title: "Adaptability",
    text: "I swiftly acclimate to new tools and methodologies, embracing innovation and remaining flexible to the dynamic demands of the industry. This allows me to seamlessly navigate between platforms like Figma and Sketch for design, while efficiently managing tasks and workflows through Jira, Notion, and Linear.",
  },
  {
    title: "Collaboration",
    text: "My adeptness in collaborative platforms like Notion fosters effective teamwork. I thrive on transparent communication, ensuring that all team members are on the same page, regardless of the tools or methods we use.",
  },
  {
    title: "Problem-Solving",
    text: "I approach challenges with a problem-solving mindset. My ability to identify issues and craft efficient solutions is a cornerstone of my work ethic.",
  },
  {
    title: "Organization and Planning",
    text: "Utilizing tools like Jira and Linear, I meticulously plan and organize projects, ensuring smooth workflows, timely deliveries, and a structured approach to complex tasks.",
  },
  {
    title: "Creativity and Design Thinking",
    text: "Platforms like Figma and Sketch are my playground for ideation and design. My eye for detail and creative flair allow me to craft visually appealing and user-friendly solutions.",
  },
] as const;

const tools = [
  { icon: figmaIcon, name: "Figma" },
  { icon: sketchIcon, name: "Sketch" },
  { icon: jiraIcon, name: "Jira" },
  { icon: notionIcon, name: "Notion" },
  { icon: linearIcon, name: "Linear" },
] as const;

export const Soft = () => (
  <section data-slot="soft-skills" className="soft-section relative overflow-hidden py-20 sm:py-24">
    {/* Background pattern */}
    <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(124,58,237,0.04)_1px,transparent_1px)] [background-size:28px_28px]" />

    {/* Gradient orbs */}
    <div className="absolute rounded-full blur-[120px] opacity-[0.08] pointer-events-none w-[550px] h-[550px] bg-[#7c3aed] -top-[180px] -left-[120px]" />
    <div className="absolute rounded-full blur-[120px] opacity-[0.08] pointer-events-none w-[450px] h-[450px] bg-[#a855f7] -bottom-[180px] -right-[120px]" />

    <div className="relative z-10 mx-auto max-w-6xl px-6">
      <div className="flex flex-col items-center gap-3 text-center mb-10">
        <Muted className="text-2xs font-semibold tracking-widest opacity-60">Beyond the code</Muted>
        <H2 className="border-0 text-3xl sm:text-4xl font-black tracking-tight">
          Soft{" "}
          <span className="bg-linear-to-br from-[#7c3aed] via-[#a855f7] to-[#6366f1] bg-clip-text text-transparent">
            Skills
          </span>
        </H2>
      </div>

      {/* Description */}
      <div className="mx-auto max-w-3xl text-center mb-14">
        <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">{description}</p>
      </div>

      {/* Checklist cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {skills.map((skill, i) => (
          <div
            key={skill.title}
            className="flex items-start gap-4 py-5 px-6 bg-card text-card-foreground rounded-[var(--radius)] shadow-[0_0_0_0.4px_var(--color-card-ring)] transition-all duration-300 animate-[soft-fade-in_0.5s_ease-out_both] hover:shadow-[0_0_0_0.4px_var(--color-ring-alt)] hover:-translate-y-0.5 max-sm:py-4 max-sm:px-5"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="shrink-0 w-8 h-8 rounded-full bg-linear-to-br from-[#7c3aed] to-[#a855f7] flex items-center justify-center text-white mt-[0.15rem]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-bold mb-[0.35rem]">{skill.title}</h3>
              <p className="text-[0.82rem] leading-[1.7] text-[#64748b] max-sm:text-xs">{skill.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tools grid */}
      <div className="mt-14 flex justify-center">
        <div className="flex flex-wrap justify-center gap-4">
          {tools.map(({ icon, name }) => (
            <div
              key={name}
              className="flex items-center gap-[0.6rem] px-4 py-2 bg-card text-card-foreground rounded-[var(--radius)] shadow-[0_0_0_0.4px_var(--color-card-ring)] transition-all duration-[0.25s] cursor-default hover:shadow-[0_0_0_0.4px_var(--color-ring-alt)] hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-center w-7 h-7">
                <Image src={icon} alt={name} width={28} height={28} />
              </div>
              <span className="font-mono text-[0.8rem] font-semibold max-sm:text-[0.72rem]">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
