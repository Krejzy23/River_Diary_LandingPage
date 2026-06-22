import { appName, developerName, supportEmail } from "../constants";
import LegalHighlights from "../components/sections/LegalHighlights";
import LegalSection from "../components/ui/LegalSection";
import { pageUrl } from "../lib/routes";

function PrivacyPolicyPage() {
  return (
    <LegalSection
      id="privacy"
      eyebrow="Last updated: June 22, 2026"
      title="Privacy Policy"
      intro={`This Privacy Policy explains how ${appName} handles information when you use the ${appName} mobile application.`}
    >
      <LegalHighlights />

      <h2>Developer and contact</h2>
      <p>
        {appName} is provided by {developerName}. For privacy questions or data
        requests, contact{" "}
        <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
      </p>

      <h2>Information we collect</h2>
      <p>
        {appName} may collect and store information you choose to add to the app,
        including:
      </p>
      <ul>
        <li>Account information, such as your email address and authentication user ID.</li>
        <li>Trip records, such as river name, start and finish, distance, dates, boat type, difficulty and notes.</li>
        <li>Crew details that you type into a trip record, such as crew names or nicknames.</li>
        <li>Route coordinates that you create or save for a trip.</li>
        <li>Water condition snapshots, such as gauge ID, station name, river name, level, flow, status, measurement time and related notes.</li>
        <li>Exported files created by you, such as GPX files or share images, when you use export or sharing features.</li>
      </ul>

      <h2>How we use information</h2>
      <p>We use your information to provide app features, including:</p>
      <ul>
        <li>Saving and syncing your private paddling logbook.</li>
        <li>Showing trip history, dashboard statistics and river trip details.</li>
        <li>Displaying saved route points and calculating route distance.</li>
        <li>Attaching water gauge context to trips.</li>
        <li>Creating GPX exports or share cards when requested by you.</li>
      </ul>

      <h2>Water data and external sources</h2>
      <p>
        {appName} uses CHMI open hydrology data to show current or recent river
        levels and flows where available. This water data is used for app
        functionality and trip context. It is informational and does not
        guarantee safe paddling conditions.
      </p>

      <h2>Storage and service providers</h2>
      <p>
        {appName} uses Firebase services from Google for authentication and
        cloud database storage. Your account and trip data are associated with
        your signed-in user account so they can be synced when you sign in.
      </p>

      <h2>Data sharing</h2>
      <p>
        We do not sell your personal information. We do not share your personal
        information with third parties for advertising. Information may be
        processed by service providers that operate app infrastructure, such as
        Firebase. Data may also be shared when you choose to export or share a
        trip file or image from your device.
      </p>

      <h2>Data security</h2>
      <p>
        We use Firebase security rules and account-based access controls to
        restrict trip records to the signed-in user account. Data is transmitted
        using HTTPS or platform-provided secure transport where applicable.
      </p>

      <h2>Data retention and deletion</h2>
      <p>
        Trip data is retained while your account exists or until you delete
        individual records. You can request deletion of your account and
        associated app data from the{" "}
        <a href={pageUrl("delete-account/")}>Delete Account page</a>.
      </p>
      <p>
        Data exported by you, such as GPX files or shared images, is stored
        outside {appName} and is not deleted from your device or from places
        where you saved or shared it.
      </p>

      <h2>Children</h2>
      <p>
        {appName} is not directed to children. If you believe a child has
        provided personal information through the app, contact us so we can
        review and delete it where appropriate.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy when the app, legal requirements or
        data practices change. The updated version will be published on this
        page with a new effective date.
      </p>
    </LegalSection>
  );
}

export default PrivacyPolicyPage;
