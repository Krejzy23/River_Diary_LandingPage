import { appName, supportEmail } from "../constants";
import LegalSection from "../components/ui/LegalSection";

const mailSubject = encodeURIComponent("River Diary account deletion request");
const mailBody = encodeURIComponent(
  "Hello,\n\nI would like to delete my River Diary account and associated app data.\n\nAccount email:\n\nThank you.",
);

function DeleteAccountPage() {
  return (
    <LegalSection
      id="delete-account"
      eyebrow="River Diary account deletion"
      title="Delete your account and data"
      intro={`Use this page to request deletion of your ${appName} account and associated app data.`}
    >
      <h2>Request deletion by email</h2>
      <p>
        To request deletion, email{" "}
        <a href={`mailto:${supportEmail}?subject=${mailSubject}&body=${mailBody}`}>
          {supportEmail}
        </a>{" "}
        from the email address connected to your {appName} account.
      </p>
      <p>Please include the following information:</p>
      <ol>
        <li>The email address used for your {appName} account.</li>
        <li>A clear sentence asking for account and app data deletion.</li>
        <li>Any extra context that helps identify the account if needed.</li>
      </ol>
      <p>
        We may ask you to confirm the request from the account email address
        before deleting data. This helps protect accounts from unauthorized
        deletion.
      </p>

      <h2>What is deleted</h2>
      <p>
        Account deletion removes the Firebase Authentication account and app
        data associated with that account, including saved river trips, route
        coordinates, crew entries, boat type, difficulty, notes and water
        condition snapshots stored in the app database.
      </p>

      <h2>What may remain</h2>
      <p>
        Data exported by you, such as GPX files or shared images, is stored
        outside {appName} and is not deleted from your device or from places
        where you saved or shared it.
      </p>
      <p>
        Limited infrastructure logs may remain with service providers for a
        short period when needed for security, abuse prevention, debugging or
        legal compliance.
      </p>

      <h2>Deletion timing</h2>
      <p>
        We aim to process valid deletion requests as soon as reasonably
        possible. If additional verification is needed, the request may take
        longer until account ownership is confirmed.
      </p>

      <h2>Need help?</h2>
      <p>
        For questions about privacy or deletion, contact{" "}
        <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.
      </p>
    </LegalSection>
  );
}

export default DeleteAccountPage;
