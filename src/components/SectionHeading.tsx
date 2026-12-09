interface SectionHeadingProps { number: string; label: string; title: string; description?: string }
const SectionHeading = ({ number, label, title, description }: SectionHeadingProps) => (
  <div className="mb-10 sm:mb-12">
    <p className="section-label mb-3"><span className="text-primary">{number}</span><span className="mx-3 text-border">/</span>{label}</p>
    <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
    {description && <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{description}</p>}
  </div>
);
export default SectionHeading;
