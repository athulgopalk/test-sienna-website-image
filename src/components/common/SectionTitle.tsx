interface SectionTitleProps {
  preTitle?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionTitle({
  preTitle,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionTitleProps) {
  const alignment = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`${alignment} reveal`}>
      {preTitle && (
        <p className="mb-2 text-sm font-medium tracking-widest uppercase text-temple-gold-dark">
          {preTitle}
        </p>
      )}
      <h2
        className={`font-heading text-3xl font-bold sm:text-4xl lg:text-[2.75rem] leading-tight ${
          light ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/80" : "text-gray-600"}`}
        >
          {subtitle}
        </p>
      )}
      <div className={`temple-divider mt-5 ${align === "center" ? "" : "justify-start"}`}>
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-temple-gold" />
      </div>
    </div>
  );
}
