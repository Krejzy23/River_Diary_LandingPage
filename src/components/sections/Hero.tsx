import { ArrowRight, ShieldCheck, Waves } from "lucide-react";

import { appName, heroPills } from "../../constants";
import { pageUrl } from "../../lib/routes";

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-[1fr_0.86fr] lg:py-24">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-black uppercase tracking-wide text-river shadow-soft">
          <Waves size={17} strokeWidth={2.5} />
          Support page for Google Play
        </p>
        <h1 className="mt-6 text-5xl font-black leading-[1.02] text-ink sm:text-6xl">
          {appName} keeps paddling trips, routes and water context in one place.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          A mobile logbook for river trips with crew history, boat type,
          route points, CHMI water gauge snapshots and public privacy controls.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {heroPills.map((pill) => (
            <span className="rounded-full bg-mist px-4 py-2 text-sm font-black text-deepRiver" key={pill}>
              {pill}
            </span>
          ))}
        </div>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a className="button-primary" href={pageUrl("privacy-policy/")}>
            Privacy Policy
            <ArrowRight size={18} strokeWidth={2.7} />
          </a>
          <a className="button-secondary" href={pageUrl("delete-account/")}>
            Request account deletion
          </a>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-river/20 via-sun/20 to-reed/20 blur-3xl" />
        <div className="relative grid grid-cols-3 gap-3 rounded-[28px] border border-line bg-white/85 p-3 shadow-panel backdrop-blur">
          <img
            alt="River Diary dashboard screen"
            className="mt-10 rounded-[22px] shadow-phone"
            src="/screenshots/dashboard.webp"
          />
          <img
            alt="River Diary flow overview screen"
            className="rounded-[22px] shadow-phone"
            src="/screenshots/flows.webp"
          />
          <img
            alt="River Diary new trip screen"
            className="mt-16 rounded-[22px] shadow-phone"
            src="/screenshots/new-trip.webp"
          />
        </div>
        <div className="absolute -bottom-5 left-6 right-6 rounded-lg border border-line bg-white p-4 shadow-soft">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-reed text-white">
              <ShieldCheck size={21} strokeWidth={2.5} />
            </div>
            <p className="text-sm font-bold leading-6 text-muted">
              Privacy Policy and account deletion resources are available from
              permanent public pages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
