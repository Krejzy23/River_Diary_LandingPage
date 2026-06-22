import { appName, developerName, supportEmail } from "../constants";
import LegalHighlights from "../components/sections/LegalHighlights";
import LegalSection from "../components/ui/LegalSection";
import { pageUrl } from "../lib/routes";

function PrivacyPolicyPage() {
  return (
    <LegalSection
      id="privacy"
      eyebrow="Naposledy aktualizováno: 22. června 2026"
      title="Zásady ochrany soukromí"
      intro={`Tyto zásady ochrany soukromí vysvětlují, jak ${appName} nakládá s informacemi při používání mobilní aplikace ${appName}.`}
    >
      <LegalHighlights />

      <h2>Vývojář a kontakt</h2>
      <p>
        Aplikaci {appName} poskytuje {developerName}. V případě dotazů k
        soukromí nebo žádostí týkajících se dat napište na{" "}
        <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
      </p>

      <h2>Jaké informace shromažďujeme</h2>
      <p>
        {appName} může shromažďovat a ukládat informace, které se rozhodnete do
        aplikace přidat, včetně:
      </p>
      <ul>
        <li>Údaje o účtu, například e-mailovou adresu a identifikátor ověřeného uživatele.</li>
        <li>Záznamy sjezdů, například název řeky, začátek a cíl, vzdálenost, datum, typ lodi, obtížnost a poznámky.</li>
        <li>Údaje o posádce, které zadáte do záznamu sjezdu, například jména nebo přezdívky členů posádky.</li>
        <li>Souřadnice trasy, které pro sjezd vytvoříte nebo uložíte.</li>
        <li>Snímky podmínek na vodě, například ID vodočtu, název stanice, název řeky, stav hladiny, průtok, stav sjízdnosti, čas měření a související poznámky.</li>
        <li>Exportované soubory vytvořené vámi, například GPX soubory nebo sdílené obrázky, když použijete funkce exportu nebo sdílení.</li>
      </ul>

      <h2>Jak informace používáme</h2>
      <p>Vaše informace používáme k poskytování funkcí aplikace, například k:</p>
      <ul>
        <li>ukládání a synchronizaci vašeho soukromého vodáckého deníku,</li>
        <li>zobrazování historie sjezdů, statistik v přehledu a detailů sjezdu,</li>
        <li>zobrazování uložených bodů trasy a výpočtu délky trasy,</li>
        <li>připojování kontextu vodočtu ke sjezdům,</li>
        <li>vytváření GPX exportů nebo sdílených karet, pokud o ně požádáte.</li>
      </ul>

      <h2>Vodní data a externí zdroje</h2>
      <p>
        {appName} používá otevřená hydrologická data ČHMÚ k zobrazení
        aktuálních nebo nedávných stavů hladin a průtoků tam, kde jsou
        dostupná. Tato vodní data slouží pro funkce aplikace a kontext sjezdu.
        Jsou pouze informativní a nezaručují bezpečné podmínky pro plavbu.
      </p>

      <h2>Ukládání a poskytovatelé služeb</h2>
      <p>
        {appName} používá služby Firebase od Googlu pro přihlašování a
        cloudové uložení databáze. Váš účet a data sjezdů jsou navázané na
        přihlášený uživatelský účet, aby je bylo možné po přihlášení
        synchronizovat.
      </p>

      <h2>Sdílení dat</h2>
      <p>
        Vaše osobní údaje neprodáváme. Vaše osobní údaje nesdílíme s třetími
        stranami pro reklamní účely. Informace mohou zpracovávat poskytovatelé
        služeb, kteří provozují infrastrukturu aplikace, například Firebase.
        Data mohou být také sdílena, pokud se rozhodnete exportovat nebo sdílet
        soubor či obrázek sjezdu ze svého zařízení.
      </p>

      <h2>Zabezpečení dat</h2>
      <p>
        Používáme bezpečnostní pravidla Firebase a přístupová oprávnění podle
        účtu, aby byly záznamy sjezdů dostupné pouze přihlášenému
        uživatelskému účtu. Data jsou přenášena pomocí HTTPS nebo bezpečného
        přenosu poskytovaného platformou tam, kde je to možné.
      </p>

      <h2>Uchování a smazání dat</h2>
      <p>
        Data sjezdů uchováváme po dobu existence vašeho účtu nebo do chvíle,
        kdy smažete jednotlivé záznamy. O smazání účtu a souvisejících dat
        aplikace můžete požádat na stránce{" "}
        <a href={pageUrl("delete-account/")}>Smazání účtu</a>.
      </p>
      <p>
        Vámi exportovaná data, například GPX soubory nebo sdílené obrázky,
        jsou uložená mimo aplikaci {appName} a nejsou smazána z vašeho zařízení
        ani z míst, kam jste je uložili nebo sdíleli.
      </p>

      <h2>Děti</h2>
      <p>
        {appName} není určen dětem. Pokud se domníváte, že dítě prostřednictvím
        aplikace poskytlo osobní údaje, kontaktujte nás, abychom je mohli
        prověřit a případně smazat.
      </p>

      <h2>Změny těchto zásad</h2>
      <p>
        Tyto zásady ochrany soukromí můžeme aktualizovat, pokud se změní
        aplikace, právní požadavky nebo způsob nakládání s daty. Aktualizovaná
        verze bude zveřejněna na této stránce s novým datem účinnosti.
      </p>
    </LegalSection>
  );
}

export default PrivacyPolicyPage;
