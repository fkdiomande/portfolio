import apiIcon from "@/assets/tech/expertise/api.svg";
import bunIcon from "@/assets/tech/expertise/bun.svg";
import cassandraIcon from "@/assets/tech/expertise/cassandra.svg";
import fastApiIcon from "@/assets/tech/expertise/fast-api.svg";
import jestIcon from "@/assets/tech/expertise/jest.svg";
import microservicesIcon from "@/assets/tech/expertise/microservices.svg";
import mongodbIcon from "@/assets/tech/expertise/mongodb.svg";
import nestIcon from "@/assets/tech/expertise/nest.js.svg";
import nodeIcon from "@/assets/tech/expertise/node.js.svg";
import postgresIcon from "@/assets/tech/expertise/postgres.svg";
import pytestIcon from "@/assets/tech/expertise/pytest.svg";
import pythonIcon from "@/assets/tech/expertise/python.svg";
import rabbitMqIcon from "@/assets/tech/expertise/rabbit-mq.svg";
import redisIcon from "@/assets/tech/expertise/redis.svg";
import sqlIcon from "@/assets/tech/expertise/sql.svg";
import { Image } from "@/components/ui/image/Image";
import { H2 } from "@/components/ui/typography/H2";
import { Muted } from "@/components/ui/typography/Muted";

const description =
  "My tenure in major corporations has provided me with invaluable expertise in resolving security concerns and crafting resilient applications. My expertise lies in the realm of Back-End Development, where I specialize in architecting and crafting the functional core of applications. Proficient in handling databases, server-side logic, and ensuring seamless data integration, my skills ensure robust, efficient, and secure back-end systems that power dynamic and high-performing applications.";

const categories = [
  {
    label: "Languages",
    icons: [
      { icon: pythonIcon, name: "Python" },
      { icon: nodeIcon, name: "Nodejs" },
      { icon: sqlIcon, name: "SQL" },
    ],
  },
  {
    label: "Frameworks",
    icons: [
      { icon: nestIcon, name: "NestJS" },
      { icon: fastApiIcon, name: "FastAPI" },
    ],
  },
  {
    label: "Unit test",
    icons: [
      { icon: jestIcon, name: "Jest" },
      { icon: bunIcon, name: "Bun test" },
      { icon: pytestIcon, name: "PyTest" },
    ],
  },
  {
    label: "Databases",
    icons: [
      { icon: redisIcon, name: "Redis" },
      { icon: postgresIcon, name: "Postgres" },
      { icon: mongodbIcon, name: "MongoDB" },
      { icon: cassandraIcon, name: "Cassandra" },
    ],
  },
  {
    label: "Others",
    icons: [
      { icon: apiIcon, name: "APIs" },
      { icon: microservicesIcon, name: "Microservices" },
      { icon: rabbitMqIcon, name: "RabbitMQ" },
    ],
  },
] as const;

export const Back = () => (
  <section id="backend" data-slot="back-end" className="back-section relative overflow-hidden py-20 sm:py-24">
    {/* Circuit pattern background */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_25px_25px,rgba(16,185,129,0.035)_2px,transparent_0),linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] [background-size:50px_50px,25px_25px,25px_25px]" />

    {/* Gradient orbs */}
    <div className="absolute rounded-full blur-[100px] opacity-15 pointer-events-none w-[500px] h-[500px] bg-[#10b981] -top-[150px] -right-[100px]" />
    <div className="absolute rounded-full blur-[100px] opacity-15 pointer-events-none w-[400px] h-[400px] bg-[#0ea5e9] -bottom-[120px] -left-[80px]" />
    <div className="absolute rounded-full blur-[100px] opacity-15 pointer-events-none w-[250px] h-[250px] bg-[#8b5cf6] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

    <div className="relative z-10 mx-auto max-w-6xl px-6">
      <div className="flex flex-col items-center gap-3 text-center mb-14">
        <Muted className="text-2xs font-semibold tracking-widest opacity-60">Building the core</Muted>
        <H2 className="border-0 text-3xl sm:text-4xl font-black tracking-tight">
          Back-End{" "}
          <span className="bg-linear-to-br from-[#10b981] to-[#0ea5e9] bg-clip-text text-transparent">Development</span>
        </H2>
      </div>

      {/* Dashboard container */}
      <div className="rounded-xl overflow-hidden bg-[#0c1017] border border-[#1c2433]">
        {/* Top nav bar */}
        <div className="flex items-center justify-between px-5 py-3 bg-[#0f151d] border-b border-[#1c2433]">
          <div className="flex items-center gap-3">
            {/* Server icon */}
            <div className="flex items-center text-[#10b981]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="8" rx="2" />
                <rect x="2" y="14" width="20" height="8" rx="2" />
                <circle cx="6" cy="6" r="1" fill="currentColor" />
                <circle cx="6" cy="18" r="1" fill="currentColor" />
              </svg>
            </div>
            <span className="font-mono text-[0.85rem] font-bold text-[#e2e8f0] -tracking-[0.01em]">Back-End</span>
            <span className="w-px h-4 bg-[#2d3748] max-sm:hidden" />
            <span className="font-mono text-xs text-[#64748b] max-sm:hidden">Skills Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 font-mono text-[0.65rem] text-[#10b981] bg-[#10b981]/[0.08] px-3 py-[0.3rem] rounded-full border border-[#10b981]/15 max-sm:hidden">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-[pulse-glow_2s_ease-in-out_infinite]" />
              All systems operational
            </span>
          </div>
        </div>

        {/* Description panel */}
        <div className="bg-[#0c1017]">
          <div className="mx-5 mt-5 mb-6 rounded-lg p-4 bg-[#10b981]/[0.04] border border-[#10b981]/10">
            <div className="flex items-center gap-2 mb-2 font-mono text-[0.7rem] font-semibold text-[#10b981] uppercase tracking-[0.05em]">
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
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              <span>Overview</span>
            </div>
            <p className="text-[0.8rem] leading-[1.7] text-[#94a3b8] max-sm:text-[0.72rem]">{description}</p>
          </div>

          {/* Category panels grid */}
          <div className="mx-5 mb-5 grid grid-cols-2 gap-4 max-sm:grid-cols-1">
            {categories.map(({ label, icons }) => (
              <div
                key={label}
                className="rounded-lg bg-[#111827] border border-[#1e293b] transition-all duration-[0.25s] hover:border-[#10b981]/25 hover:shadow-[0_0_20px_rgba(16,185,129,0.04)] [&:last-child:nth-child(odd)]:col-span-full"
              >
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="font-mono text-xs font-semibold text-[#e2e8f0] uppercase tracking-[0.05em]">
                    {label}
                  </span>
                  <span className="font-mono text-[0.6rem] text-[#10b981] bg-[#10b981]/10 px-2 py-[0.15rem] rounded-full font-semibold">
                    {icons.length}
                  </span>
                </div>
                <div className="h-px mx-4 opacity-50 bg-[linear-gradient(90deg,transparent,#1e293b_20%,#10b981_50%,#1e293b_80%,transparent)]" />
                <div className="p-4 min-h-[60px]">
                  <div className="flex flex-wrap gap-[0.6rem]">
                    {icons.map(({ icon, name }) => (
                      <div
                        key={name}
                        className="group/tech flex items-center gap-2 px-3 py-[0.4rem] bg-[#0c1017] border border-[#1c2433] rounded-lg transition-all duration-200 cursor-default hover:bg-[#162031] hover:border-[#10b981] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(16,185,129,0.1)]"
                      >
                        <div className="flex items-center justify-center w-[26px] h-[26px]">
                          <Image src={icon} alt={name} width={26} height={26} />
                        </div>
                        <span className="font-mono text-[0.78rem] font-medium text-[#cbd5e1] max-sm:text-[0.7rem]">
                          {name}
                        </span>
                        <span className="w-[5px] h-[5px] rounded-full bg-[#10b981] opacity-60 ml-auto group-hover/tech:opacity-100 group-hover/tech:shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer bar */}
        <div className="flex items-center justify-between px-5 py-2 bg-[#0f151d] border-t border-[#1c2433]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-[0.35rem] font-mono text-[0.6rem] text-[#64748b]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
              99.9% uptime
            </span>
            <span className="flex items-center gap-[0.35rem] font-mono text-[0.6rem] text-[#64748b]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Secure
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-[0.35rem] font-mono text-[0.6rem] text-[#64748b]">Node v22</span>
            <span className="flex items-center gap-[0.35rem] font-mono text-[0.6rem] text-[#64748b]">Python 3.12</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);
