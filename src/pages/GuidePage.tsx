import { formatTitle } from '../lib/formatTitle'

export function GuidePage() {
  return (
    <section className="space-y-4">
      <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Guide</p>
      <h1 className="text-2xl font-bold">{formatTitle('getting started')}</h1>
      <p className="max-w-2xl text-slate-300">
        Add your long-form content files in <code className="rounded bg-slate-800 px-1">src/content</code>{' '}
        and keep presentation logic in components and pages.
      </p>
    </section>
  )
}
