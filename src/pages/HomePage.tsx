import { featuredSections } from '../content/sections'

export function HomePage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Welcome</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Content Driven Guide Starter</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          This starter is designed for writing structured guides with clean separation between
          content and UI.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredSections.map((section) => (
          <article className="rounded-xl border border-slate-800 bg-slate-900 p-4" key={section.slug}>
            <h2 className="text-lg font-semibold text-cyan-200">{section.title}</h2>
            <p className="mt-2 text-sm text-slate-300">{section.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
