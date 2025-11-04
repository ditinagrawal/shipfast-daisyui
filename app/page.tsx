export default function HomePage() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-8">
      <h1 className="text-6xl font-black tracking-tight">Shipfast</h1>
      <div className="flex max-w-lg flex-wrap justify-center gap-4">
        <div className="badge badge-secondary">Next.js</div>
        <div className="badge badge-accent">TypeScript</div>
        <div className="badge badge-primary">TailwindCSS</div>
        <div className="badge badge-primary">DaisyUI</div>
        <div className="badge badge-secondary">Neon DB</div>
        <div className="badge badge-error">Drizzle ORM</div>
        <div className="badge badge-success">Better Auth</div>
        <div className="badge badge-warning">Bun</div>
      </div>
    </div>
  );
}
