import anthropicIcon from "@/assets/tech/expertise/anthropic.svg";
import claudeCodeIcon from "@/assets/tech/expertise/claude-code.svg";
import codexIcon from "@/assets/tech/expertise/codex.svg";
import crewaiIcon from "@/assets/tech/expertise/crewai.svg";
import cursorIcon from "@/assets/tech/expertise/cursor.svg";
import githubCopilotIcon from "@/assets/tech/expertise/github-copilot.svg";
import lancedbIcon from "@/assets/tech/expertise/lancedb.svg";
import langchainIcon from "@/assets/tech/expertise/langchain.svg";
import langgraphIcon from "@/assets/tech/expertise/langgraph.svg";
import mcpIcon from "@/assets/tech/expertise/mcp.svg";
import openaiIcon from "@/assets/tech/expertise/openai.svg";
import openrouterIcon from "@/assets/tech/expertise/openrouter.svg";
import pineconeIcon from "@/assets/tech/expertise/pinecone.svg";
import pythonIcon from "@/assets/tech/expertise/python.svg";
import ragIcon from "@/assets/tech/expertise/rag.svg";
import temporalIcon from "@/assets/tech/expertise/temporal.svg";
import typescriptIcon from "@/assets/tech/expertise/typescript.svg";
import { Image } from "@/components/ui/image/Image";
import { H2 } from "@/components/ui/typography/H2";
import { Muted } from "@/components/ui/typography/Muted";

const description =
  "Specialized in building intelligent, autonomous AI systems that reason, plan, and execute complex workflows. From designing multi-agent architectures to implementing RAG pipelines and integrating LLMs through unified routing layers, I deliver AI solutions that go beyond simple prompting — creating agents that think, collaborate, and adapt.";

const categories = [
  {
    label: "LLM Providers & Routing",
    icons: [
      { icon: openaiIcon, name: "OpenAI" },
      { icon: anthropicIcon, name: "Anthropic" },
      { icon: openrouterIcon, name: "OpenRouter" },
    ],
  },
  {
    label: "Frameworks",
    icons: [
      { icon: langchainIcon, name: "LangChain" },
      { icon: langgraphIcon, name: "LangGraph" },
      { icon: crewaiIcon, name: "CrewAI" },
    ],
  },
  {
    label: "Durable Orchestration",
    icons: [{ icon: temporalIcon, name: "Temporal" }],
  },
  {
    label: "Vector Databases",
    icons: [
      { icon: lancedbIcon, name: "LanceDB" },
      { icon: pineconeIcon, name: "Pinecone" },
    ],
  },
  {
    label: "AI Dev Tools",
    icons: [
      { icon: claudeCodeIcon, name: "Claude Code" },
      { icon: codexIcon, name: "Codex" },
      { icon: cursorIcon, name: "Cursor" },
      { icon: githubCopilotIcon, name: "GitHub Copilot" },
    ],
  },
  {
    label: "Patterns",
    icons: [
      { icon: ragIcon, name: "RAG" },
      { icon: mcpIcon, name: "MCP" },
    ],
  },
  {
    label: "Languages",
    icons: [
      { icon: pythonIcon, name: "Python" },
      { icon: typescriptIcon, name: "TypeScript" },
    ],
  },
] as const;

export const Ai = () => (
  <section id="ai" data-slot="ai-agentic" className="ai-section relative overflow-hidden py-20 sm:py-24">
    {/* Neural network pattern background */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30px_30px,rgba(139,92,246,0.04)_2px,transparent_0),radial-gradient(circle_at_60px_60px,rgba(139,92,246,0.025)_1px,transparent_0),linear-gradient(rgba(139,92,246,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.015)_1px,transparent_1px)] [background-size:60px_60px,60px_60px,30px_30px,30px_30px]" />

    {/* Gradient orbs */}
    <div className="absolute rounded-full blur-[100px] opacity-15 pointer-events-none w-[500px] h-[500px] bg-[#8b5cf6] -top-[150px] -left-[100px]" />
    <div className="absolute rounded-full blur-[100px] opacity-15 pointer-events-none w-[400px] h-[400px] bg-[#a78bfa] -bottom-[120px] -right-[80px]" />
    <div className="absolute rounded-full blur-[100px] opacity-15 pointer-events-none w-[250px] h-[250px] bg-[#c084fc] top-1/2 right-[20%] -translate-y-1/2" />

    <div className="relative z-10 mx-auto max-w-6xl px-6">
      <div className="flex flex-col items-center gap-3 text-center mb-14">
        <Muted className="text-2xs font-semibold tracking-widest opacity-60">Intelligent systems</Muted>
        <H2 className="border-0 text-3xl sm:text-4xl font-black tracking-tight">
          AI &{" "}
          <span className="bg-linear-to-br from-[#8b5cf6] to-[#c084fc] bg-clip-text text-transparent">Agentic</span>
        </H2>
      </div>

      {/* Chat window container */}
      <div className="rounded-xl overflow-hidden bg-[#0d0b1a] border border-[#1e1635]">
        {/* Title bar */}
        <div className="flex items-center justify-between px-5 py-3 bg-[#110e20] border-b border-[#1e1635]">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#8b5cf6]/15 border border-[#8b5cf6]/25 flex items-center justify-center text-[#8b5cf6]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 8V4H8" />
                <rect x="2" y="2" width="20" height="20" rx="2" />
                <path d="m2 12 6-3 6 3 6-3" />
                <path d="m2 18 6-3 6 3 6-3" />
              </svg>
            </div>
            <span className="font-mono text-[0.85rem] font-bold text-[#e2e8f0] -tracking-[0.01em]">AI & Agentic</span>
            <span className="w-px h-4 bg-[#2d2645] max-sm:hidden" />
            <span className="font-mono text-xs text-[#64748b] max-sm:hidden">Agent Chat</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2 font-mono text-[0.65rem] text-[#8b5cf6] bg-[#8b5cf6]/[0.08] px-3 py-[0.3rem] rounded-full border border-[#8b5cf6]/15 max-sm:hidden">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6] animate-[ai-pulse-glow_2s_ease-in-out_infinite]" />
              Online
            </span>
          </div>
        </div>

        {/* Chat body */}
        <div className="px-5 py-6 bg-[#0d0b1a]">
          {/* System prompt message */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[0.6rem] font-bold tracking-[0.08em] px-2 py-[0.15rem] rounded text-[#f59e0b] bg-[#f59e0b]/10 border border-[#f59e0b]/15">
                SYSTEM
              </span>
              <span className="font-mono text-[0.6rem] text-[#475569]">prompt</span>
            </div>
            <div className="rounded-xl rounded-tl-sm px-4 py-[0.85rem] text-[0.8rem] leading-[1.7] max-sm:text-[0.72rem] bg-[#f59e0b]/[0.04] border border-[#f59e0b]/10 text-[#94a3b8]">
              <p>{description}</p>
            </div>
          </div>

          {/* User message asking about capabilities */}
          <div className="mb-6 flex flex-col items-end">
            <div className="flex items-center gap-2 mb-2 justify-end">
              <span className="font-mono text-[0.6rem] text-[#475569]">just now</span>
              <span className="font-mono text-[0.6rem] font-bold tracking-[0.08em] px-2 py-[0.15rem] rounded text-[#3b82f6] bg-[#3b82f6]/10 border border-[#3b82f6]/15">
                USER
              </span>
            </div>
            <div className="rounded-xl rounded-tr-sm px-4 py-[0.85rem] text-[0.8rem] leading-[1.7] max-sm:text-[0.72rem] bg-[#3b82f6]/[0.08] border border-[#3b82f6]/[0.12] text-[#cbd5e1] inline-block max-w-[80%] max-sm:max-w-full">
              <p>What tools and frameworks are in your stack?</p>
            </div>
          </div>

          {/* Agent response with tool calls */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-[0.6rem] font-bold tracking-[0.08em] px-2 py-[0.15rem] rounded text-[#8b5cf6] bg-[#8b5cf6]/10 border border-[#8b5cf6]/15">
                AGENT
              </span>
              <span className="font-mono text-[0.6rem] text-[#475569]">responding...</span>
              <span className="flex items-center gap-[3px] ml-1">
                <span className="w-1 h-1 rounded-full bg-[#8b5cf6] animate-[typing-bounce_1.4s_ease-in-out_infinite]" />
                <span className="w-1 h-1 rounded-full bg-[#8b5cf6] animate-[typing-bounce_1.4s_ease-in-out_infinite] [animation-delay:0.2s]" />
                <span className="w-1 h-1 rounded-full bg-[#8b5cf6] animate-[typing-bounce_1.4s_ease-in-out_infinite] [animation-delay:0.4s]" />
              </span>
            </div>

            {/* Tool calls as response */}
            <div>
              {categories.map(({ label, icons }) => (
                <div
                  key={label}
                  className="mb-3 bg-[#13102a] border border-[#1e1b3a] rounded-lg overflow-hidden transition-all duration-[0.25s] hover:border-[#8b5cf6]/25 hover:shadow-[0_0_20px_rgba(139,92,246,0.04)]"
                >
                  <div className="flex items-center gap-2 px-3 py-2 bg-[#8b5cf6]/[0.06] border-b border-[#1e1b3a] text-[#8b5cf6]">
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
                      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                    </svg>
                    <span className="font-mono text-[0.7rem] font-semibold text-[#a78bfa]">
                      tool_use: {label.toLowerCase().replace(/\s+/g, "_")}
                    </span>
                    <span className="font-mono text-[0.55rem] text-[#8b5cf6] bg-[#8b5cf6]/10 px-[0.4rem] py-[0.1rem] rounded-full font-semibold ml-auto">
                      {icons.length} loaded
                    </span>
                  </div>
                  <div className="px-3 py-3">
                    <div className="flex flex-wrap gap-[0.6rem]">
                      {icons.map(({ icon, name }) => (
                        <div
                          key={name}
                          className="group/item flex items-center gap-2 px-3 py-[0.4rem] bg-[#0d0b1a] border border-[#1e1635] rounded-lg transition-all duration-200 cursor-default hover:bg-[#1a1535] hover:border-[#8b5cf6] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(139,92,246,0.1)]"
                        >
                          <div className="flex items-center justify-center w-[26px] h-[26px]">
                            <Image src={icon} alt={name} width={26} height={26} />
                          </div>
                          <span className="font-mono text-[0.78rem] font-medium text-[#cbd5e1] max-sm:text-[0.7rem]">
                            {name}
                          </span>
                          <span className="text-[#8b5cf6] opacity-50 ml-auto flex items-center group-hover/item:opacity-100">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="10"
                              height="10"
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
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Input bar */}
        <div className="flex items-center gap-3 px-5 py-3 bg-[#110e20] border-t border-[#1e1635]">
          <div className="flex-1 flex items-center gap-2 bg-[#0d0b1a] border border-[#1e1635] rounded-lg px-3 py-2">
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
              className="text-[#8b5cf6] opacity-50"
              aria-hidden="true"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span className="font-mono text-[0.72rem] text-[#3d3559]">Ask the agent...</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.6rem] text-[#64748b] max-sm:hidden">Multi-Agent</span>
            <span className="font-mono text-[0.6rem] text-[#64748b] max-sm:hidden">RAG Pipeline</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);
