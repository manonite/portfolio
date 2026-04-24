const variantClasses = {
  'chip-teal': 'text-neon-ice-400 border border-neon-ice-500/25 bg-neon-ice-500/5',
  'chip-violet': 'text-midnight-violet-300 border border-midnight-violet-500/25 bg-midnight-violet-500/5',
  'chip-red': 'text-amaranth-300 border border-amaranth-500/30 bg-amaranth-500/5',
  'chip-blue': 'text-baltic-blue-300 border border-baltic-blue-500/30 bg-baltic-blue-500/5',
}

function SkillChip({ label, variant = 'chip-teal' }) {
  return (
    <span
      className={`chip-shape inline-flex px-3 py-2 text-[0.65rem] uppercase tracking-[0.14em] transition duration-200 hover:-translate-y-[2px] hover:brightness-125 ${variantClasses[variant]}`}
    >
      {label}
    </span>
  )
}

export default SkillChip
