import { appName, developerName, supportEmail } from "../../constants";
import { pageUrl } from "../../lib/routes";

function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-[1fr_auto] md:px-8">
        <div>
          <p className="text-lg font-black text-ink">{appName}</p>
          <p className="mt-2 max-w-2xl leading-7 text-muted">
            Vodácký deník, archiv sjezdů a veřejné podpůrné stránky pro
            otázky k soukromí a žádosti o smazání účtu.
          </p>
          <p className="mt-4 text-sm font-bold text-muted">
            Vývojář: {developerName}
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm font-bold">
          <a className="text-river hover:text-deepRiver" href={pageUrl("privacy-policy/")}>
            Zásady ochrany soukromí
          </a>
          <a className="text-river hover:text-deepRiver" href={pageUrl("delete-account/")}>
            Smazání účtu
          </a>
          <a className="text-river hover:text-deepRiver" href={`mailto:${supportEmail}`}>
            {supportEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
