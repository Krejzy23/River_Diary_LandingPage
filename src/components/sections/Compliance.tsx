import { complianceLinks } from "../../constants";
import { pageUrl } from "../../lib/routes";
import SectionHeader from "../ui/SectionHeader";

function Compliance() {
  return (
    <section id="privacy-ready" className="mx-auto max-w-6xl px-5 py-16 md:px-8 lg:py-20">
      <SectionHeader
        eyebrow="#Soukromí a data"
        title="Veřejné odkazy pro kontrolu aplikace a podporu uživatelů"
        text="Tyto stránky jsou určené pro pole zásad soukromí a mazání účtu v Google Play Console."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {complianceLinks.map((link) => {
          const Icon = link.icon;
          const href = link.path.startsWith("#") ? link.path : pageUrl(link.path);

          return (
            <a
              className="group rounded-lg border border-line bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:border-river/50"
              href={href}
              key={link.title}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-mist text-river transition group-hover:bg-river group-hover:text-white">
                <Icon size={24} strokeWidth={2.4} />
              </div>
              <h3 className="mt-5 text-xl font-black text-ink">{link.title}</h3>
              <p className="mt-3 leading-7 text-muted">{link.text}</p>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export default Compliance;
