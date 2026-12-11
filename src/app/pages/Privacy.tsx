import LegalPage from "../components/LegalPage";
import { privacyBlocks } from "../content/legal";

export default function Privacy() {
  return <LegalPage title="Privacy Policy" blocks={privacyBlocks} />;
}
