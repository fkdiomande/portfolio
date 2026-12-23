import { Button } from "@/components/ui/button/Button";
import { H1 } from "@/components/ui/typography/H1";
import { Lead } from "@/components/ui/typography/Lead";

export const meta = {
  title: "Page not found — Franck DIOMANDE",
  description: "This page does not exist.",
};

export const NotFoundPage = () => (
  <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
    <span className="text-6xl font-black tracking-tight bg-[linear-gradient(135deg,var(--color-primary)_0%,var(--color-secondary)_100%)] bg-clip-text text-transparent">
      404
    </span>
    <H1>This page does not exist</H1>
    <Lead className="max-w-md">The link may be broken, or the page may have moved.</Lead>
    <div className="flex gap-3">
      <Button href="/" size="xl">
        Back to home
      </Button>
      <Button href="/resume" variant="outline" size="xl">
        View Resume
      </Button>
    </div>
  </main>
);
