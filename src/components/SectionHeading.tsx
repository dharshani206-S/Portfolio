interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a192f]/8 border border-[#0a192f]/12 mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-[#0a192f]" />
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1d3557]">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0a192f]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-base text-[#526785] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
