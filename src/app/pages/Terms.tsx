import LegalPage from "../components/LegalPage";
import { termsBlocks } from "../content/legal";

export default function Terms() {
  return <LegalPage title="Terms of Use" blocks={termsBlocks} />;
}
