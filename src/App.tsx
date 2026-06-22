import { useEffect } from "react";

import BackgroundLayout from "./components/layout/BackgroundLayout";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import DeleteAccountPage from "./pages/DeleteAccountPage";
import HomePage from "./pages/HomePage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import { getCurrentPage, type Page } from "./lib/routes";

const pageMeta: Record<Page, { title: string; description: string }> = {
  home: {
    title: "Vodácký deník - deník sjezdů a podpora pro stavy vody",
    description:
      "Vodácký deník je mobilní deník pro sjezdy českých řek, posádky, trasy a kontext vodočtů ČHMÚ.",
  },
  privacy: {
    title: "Zásady ochrany soukromí - Vodácký deník",
    description:
      "Zásady ochrany soukromí pro aplikaci Vodácký deník včetně dat účtu, záznamů sjezdů, úložiště Firebase a možností smazání.",
  },
  delete: {
    title: "Smazání účtu - Vodácký deník",
    description:
      "Pokyny pro žádost o smazání účtu v aplikaci Vodácký deník a souvisejících dat aplikace.",
  },
};

function App() {
  const page = getCurrentPage();

  useEffect(() => {
    document.title = pageMeta[page].title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", pageMeta[page].description);
    }
  }, [page]);

  return (
    <BackgroundLayout>
      <Navbar currentPage={page} />
      <main>
        {page === "home" && <HomePage />}
        {page === "privacy" && <PrivacyPolicyPage />}
        {page === "delete" && <DeleteAccountPage />}
      </main>
      <Footer />
    </BackgroundLayout>
  );
}

export default App;
