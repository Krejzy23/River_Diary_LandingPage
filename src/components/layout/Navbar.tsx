import { Anchor, FileText, Trash2 } from "lucide-react";

import { appName, navItems } from "../../constants";
import { pageUrl, type Page } from "../../lib/routes";

type NavbarProps = {
  currentPage: Page;
};

function Navbar({ currentPage }: NavbarProps) {
  const isHome = currentPage === "home";

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a className="flex items-center gap-3" href={pageUrl()}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-river text-white shadow-soft">
            <Anchor size={21} strokeWidth={2.6} />
          </span>
          <span className="text-lg font-black text-ink">{appName}</span>
        </a>

        {isHome ? (
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a className="nav-link" href={`#${item.id}`} key={item.id}>
                {item.label}
              </a>
            ))}
          </div>
        ) : null}

        <div className="flex items-center gap-2">
          <a
            className="hidden rounded-md px-3 py-2 text-sm font-black text-muted transition hover:bg-mist hover:text-ink sm:inline-flex"
            href={pageUrl("privacy-policy/")}
          >
            <FileText className="mr-2" size={16} strokeWidth={2.5} />
            Soukromí
          </a>
          <a className="button-primary min-h-10 px-3 py-2 text-sm" href={pageUrl("delete-account/")}>
            <Trash2 size={16} strokeWidth={2.5} />
            Smazat data
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
