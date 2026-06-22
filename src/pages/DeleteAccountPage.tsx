import { appName, supportEmail } from "../constants";
import LegalSection from "../components/ui/LegalSection";

const mailSubject = encodeURIComponent("Žádost o smazání účtu ve Vodáckém deníku");
const mailBody = encodeURIComponent(
  "Dobrý den,\n\nchci požádat o smazání svého účtu ve Vodáckém deníku a souvisejících dat aplikace.\n\nE-mail účtu:\n\nDěkuji.",
);

function DeleteAccountPage() {
  return (
    <LegalSection
      id="delete-account"
      eyebrow="Smazání účtu ve Vodáckém deníku"
      title="Smazání účtu a dat"
      intro={`Pomocí této stránky můžete požádat o smazání účtu v aplikaci ${appName} a souvisejících dat aplikace.`}
    >
      <h2>Žádost e-mailem</h2>
      <p>
        O smazání požádejte e-mailem na adresu{" "}
        <a href={`mailto:${supportEmail}?subject=${mailSubject}&body=${mailBody}`}>
          {supportEmail}
        </a>{" "}
        z e-mailové adresy připojené k vašemu účtu v aplikaci {appName}.
      </p>
      <p>Do žádosti prosím uveďte tyto informace:</p>
      <ol>
        <li>E-mailovou adresu použitou pro účet v aplikaci {appName}.</li>
        <li>Jasnou větu, že žádáte o smazání účtu a dat aplikace.</li>
        <li>Případný další kontext, který pomůže účet identifikovat.</li>
      </ol>
      <p>
        Před smazáním dat vás můžeme požádat o potvrzení žádosti z e-mailové
        adresy účtu. Pomáhá to chránit účty před neoprávněným smazáním.
      </p>

      <h2>Co bude smazáno</h2>
      <p>
        Smazání účtu odstraní účet ve Firebase Authentication a data aplikace
        související s tímto účtem, včetně uložených sjezdů řek, souřadnic tras,
        záznamů posádky, typu lodi, obtížnosti, poznámek a snímků podmínek na
        vodě uložených v databázi aplikace.
      </p>

      <h2>Co může zůstat</h2>
      <p>
        Vámi exportovaná data, například GPX soubory nebo sdílené obrázky,
        jsou uložená mimo aplikaci {appName} a nejsou smazána z vašeho zařízení
        ani z míst, kam jste je uložili nebo sdíleli.
      </p>
      <p>
        Omezené infrastrukturní logy mohou po krátkou dobu zůstat u
        poskytovatelů služeb, pokud jsou potřeba pro zabezpečení, prevenci
        zneužití, ladění nebo splnění právních povinností.
      </p>

      <h2>Termín zpracování</h2>
      <p>
        Platné žádosti o smazání se snažíme zpracovat co nejdříve. Pokud bude
        potřeba dodatečné ověření, může zpracování žádosti trvat déle, dokud
        nebude potvrzeno vlastnictví účtu.
      </p>

      <h2>Potřebujete pomoct?</h2>
      <p>
        V případě dotazů k soukromí nebo mazání dat napište na{" "}
        <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
      </p>
    </LegalSection>
  );
}

export default DeleteAccountPage;
