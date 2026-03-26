export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
        <h1 className="text-7xl font-bold tracking-tight text-on-surface sm:text-8xl">
          Z-OS
        </h1>
        <p className="mt-6 max-w-2xl text-xl text-on-surface-2">
          A fractal database that{" "}
          <span className="font-semibold text-on-surface">IS</span> an
          operating system
        </p>
        <p className="mt-3 text-lg text-on-surface-3">
          One image. Every machine.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <span className="h-3 w-3 rounded-full bg-zeros" />
          <span className="h-3 w-3 rounded-full bg-derez" />
          <span className="h-3 w-3 rounded-full bg-full" />
        </div>
      </section>

      {/* Feature Cards */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-3">
          <FeatureCard
            title="Signal Chains"
            description="Every computation is a signal flowing through a graph. No threads. No locks. No deadlocks."
          />
          <FeatureCard
            title="VAULT"
            description="Every write creates a version. Undo is unlimited. History is forever. Time is a dimension, not a feature."
          />
          <FeatureCard
            title="MasQ"
            description="Data looks different depending on who's looking. Security isn't a layer — it's perception."
          />
        </div>
      </section>

      {/* Personas */}
      <section className="mx-auto max-w-4xl px-6 pb-24">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-zeros/40 bg-surface-high p-8">
            <h3 className="text-2xl font-bold text-zeros">Zeros</h3>
            <p className="mt-3 text-on-surface-2">
              Build it. Robotics-first for students who think with their hands.
            </p>
          </div>
          <div className="rounded-xl border border-derez/40 bg-surface-high p-8">
            <h3 className="text-2xl font-bold text-derez">DereZ</h3>
            <p className="mt-3 text-on-surface-2">
              Code it. Dev-first for students who think with their brains.
            </p>
          </div>
        </div>
        <p className="mt-6 text-center text-on-surface-3">
          Same OS. Same capability. Different starting point.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-top px-6 py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span className="text-sm text-on-surface-3">Codex Labs LLC</span>
          <a
            href="https://github.com/codexlabs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-on-surface-3 transition-colors hover:text-on-surface"
          >
            GitHub
          </a>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl bg-surface-high p-8">
      <h3 className="text-xl font-bold text-on-surface">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-on-surface-2">
        {description}
      </p>
    </div>
  );
}
