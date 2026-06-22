import {
  CalendarDays,
  CloudSun,
  FileText,
  Gauge,
  Map,
  Route,
  ShieldCheck,
  ShipWheel,
  Trash2,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";

export const appName = "Vodácký deník";
export const developerName = "Aleš Krejzl";
export const supportEmail = "ales.krejzl@gmail.com";

export const navItems = [
  { label: "Funkce", id: "features" },
  { label: "Vodní data", id: "water-data" },
  { label: "Soukromí", id: "privacy-ready" },
  { label: "Časté dotazy", id: "faq" },
];

export const heroPills = [
  "Vodácký deník",
  "Vodočty ČHMÚ",
  "Úseky českých řek",
  "Import tras v GPX",
  "Export tras do GPX",
  "Sdílení sjezdů"
];

export type Feature = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const features: Feature[] = [
  {
    icon: Route,
    title: "Deník sjezdů",
    text: "Ukládejte sjezdy řek včetně trasy, kilometráže, posádky, typu lodi, obtížnosti a poznámek.",
  },
  {
    icon: Gauge,
    title: "Podmínky na vodě",
    text: "Ke sjezdu můžete připojit snímek vodočtu a mít hladinu, průtok i měrnou stanici pohromadě.",
  },
  {
    icon: Users,
    title: "Historie posádek",
    text: "Sledujte, kdo s vámi jel, a nechte si během sezony růst osobní archiv sjezdů.",
  },
  {
    icon: Map,
    title: "Mapa a GPX",
    text: "Plánujte nebo ukládejte body trasy v mapě a importujte nebo exportujte projeté trasy jako GPX soubory.",
  },
];

export type WaterDataItem = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const waterDataItems: WaterDataItem[] = [
  {
    icon: Waves,
    title: "Přehled českých řek",
    text: "Oblíbené vodácké české řeky jsou rozdělené podle úseků s rychlým orientačním stavem sjízdnosti.",
  },
  {
    icon: CloudSun,
    title: "Otevřená hydrologická data",
    text: "Aktuální stavy hladin a průtoky se načítají z otevřených hydrologických dat ČHMÚ tam, kde jsou dostupná.",
  },
  {
    icon: CalendarDays,
    title: "Historický kontext",
    text: "Detail úseku obsahuje nedávný trend hladiny pro snazší rozhodování před výletem.",
  },
];

export const complianceLinks = [
  {
    icon: FileText,
    title: "Zásady ochrany soukromí",
    text: "Veřejné zásady popisující data účtu, záznamy sjezdů, poskytovatele infrastruktury, uchování a mazání dat.",
    path: "privacy-policy/",
  },
  {
    icon: Trash2,
    title: "Smazání účtu",
    text: `Veřejná stránka, kde mohou uživatelé požádat o smazání účtu v aplikaci ${appName} a souvisejících dat.`,
    path: "delete-account/",
  },
  {
    icon: ShieldCheck,
    title: "Podpora pro Google Play",
    text: "Jasné odkazy pro kontrolu aplikace, otázky k soukromí a žádosti o smazání dat.",
    path: "#faq",
  },
];

export const faqItems = [
  {
    question: `Je ${appName} dostupný na Google Play?`,
    answer:
      "Android aplikace je připravená pro testování na Google Play. Tato podpůrná stránka obsahuje veřejné odkazy na zásady soukromí a smazání dat potřebné pro kontrolu aplikace.",
  },
  {
    question: `Prodává ${appName} osobní údaje?`,
    answer:
      `${appName} neprodává osobní údaje a nesdílí uživatelská data s třetími stranami pro reklamní účely.`,
  },
  {
    question: "Kde se ukládají data aplikace?",
    answer:
      `${appName} používá služby Firebase od Googlu pro přihlášení a cloudové uložení databáze propojené s přihlášeným uživatelským účtem.`,
  },
  {
    question: "Mohou uživatelé smazat svůj účet a data?",
    answer:
      "Ano. Uživatelé mohou požádat o smazání účtu a souvisejících dat aplikace přes veřejnou stránku pro smazání účtu nebo kontaktováním podpory.",
  },
];

export const legalHighlights = [
  {
    icon: ShipWheel,
    title: "Uživatelský deník",
    text: "Vodáci sami vybírají, které sjezdy, jména posádky, body trasy a poznámky do aplikace přidají.",
  },
  {
    icon: ShieldCheck,
    title: "Soukromé podle účtu",
    text: "Záznamy sjezdů jsou navázané na přihlášený uživatelský účet a nejsou veřejné.",
  },
  {
    icon: Trash2,
    title: "Cesta k žádosti o smazání",
    text: "Stránka pro smazání dává uživatelům jasný způsob, jak požádat o odstranění účtu a dat.",
  },
];
