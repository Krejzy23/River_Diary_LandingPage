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
    title: "River Diary - Paddling logbook and river flow support",
    description:
      "River Diary is a paddling logbook for river trips, crew history, routes and CHMI water gauge context.",
  },
  privacy: {
    title: "Privacy Policy - River Diary",
    description:
      "Privacy Policy for the River Diary mobile app, including account data, trip records, Firebase storage and deletion options.",
  },
  delete: {
    title: "Delete Account - River Diary",
    description:
      "Instructions for requesting deletion of a River Diary account and associated app data.",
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
