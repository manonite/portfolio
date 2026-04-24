function TerminalCard({ children, filename = 'dev.config.json', tone = 'teal', className = '' }) {
  const borderTone = tone === 'red' ? 'border-amaranth-500/12' : 'border-neon-ice-500/12'

  return (
    <div className={`relative overflow-hidden border bg-pale-slate-900 ${borderTone} ${className}`}>
      <div className="h-[2px] w-full bg-gradient-to-r from-neon-ice-500 via-amaranth-500 to-midnight-violet-500" />

      <div className="flex items-center justify-between border-b border-pale-slate-800 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        </div>
        <span className="text-[0.7rem] uppercase tracking-[0.18em] text-pale-slate-500">{filename}</span>
      </div>

      <div className="px-4 py-4">{children}</div>
    </div>
  )
}

export default TerminalCard
