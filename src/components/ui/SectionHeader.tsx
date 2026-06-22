type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  text: string;
};

function SectionHeader({ eyebrow, title, text }: SectionHeaderProps) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-black uppercase tracking-wide text-river">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black leading-tight text-ink sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-lg leading-8 text-muted">{text}</p>
    </div>
  );
}

export default SectionHeader;
