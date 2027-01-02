import { CaseStudy, caseMetadata, Part, Points, Steps } from "@/components/case/CaseStudy";
import { LoadNumbers, Phones, SystemDiagram, ThreatTable } from "@/components/case/Figures";
import { LoadEvidence } from "@/components/Evidence";

const slug = "payme-qris-audio";
export const metadata = caseMetadata(slug);

export default function Page() {
  return (
    <CaseStudy slug={slug} facts={[["Type", "Bachelor’s final project, 2025"], ["Team", "Three students"], ["My part", "Payment verification, threat modeling, testing"], ["Made for", "Small merchants in Indonesia"]]}>
      <Part title="A screenshot is not proof of payment">
        <p>QRIS is Indonesia’s national standard for QR payments. Many shops use one printed code for every sale: the buyer types the amount and shows a success screen, which can be edited or faked. Checking the bank balance each time is too slow when the shop is busy.</p>
        <p>With PayMe, the cashier enters the amount, the app shows a code for that sale only, and the phone announces in Indonesian when the payment has succeeded.</p>
        <Phones />
      </Part>
      <Part title="How a payment is verified">
        <Steps items={[
          ["The cashier enters the amount", "The app sends it to the server with the cashier’s signed session token (JWT)."],
          ["The server requests a new QRIS code", "The amount is fixed in the code, and the sale is stored as pending."],
          ["The customer scans and pays", "The payment gateway reports the payment, and the server marks the sale as successful."],
          ["The app checks the status", "It asks the server about this sale. The customer’s phone is not part of the check."],
          ["The phone says it out loud", "Text-to-speech says “uang masuk”, meaning “money received”, followed by the amount in rupiah."],
        ]} />
        <SystemDiagram />
      </Part>
      <Part title="What could go wrong, and the answer to it">
        <p>I used STRIDE to look for ways each part of the system could be abused.</p>
        <ThreatTable />
        <p>This is a threat model from the design stage, not an independent penetration test. The report lists encrypted token storage and app code obfuscation as further work.</p>
      </Part>
      <Part title="Tested until it slowed down">
        <p>All 63 alpha-test scenarios passed, and 30 people answered the beta-test questionnaire. We then ran the k6 load test 30 times.</p>
        <LoadEvidence />
        <LoadNumbers />
        <p>In run 22, 18.27% of requests failed and responses slowed sharply. The system would need more capacity before handling heavy traffic.</p>
      </Part>
      <Part title="What the tests leave open">
        <Points items={[
          ["The test conditions are recorded for one run only.", "The report gives run 30 a peak of 75 virtual users, against a server on the local machine. It does not record the peak for the others."],
          ["Nothing limits heavy traffic yet.", "Rate limiting and more capacity are the next step."],
        ]} />
      </Part>
      <Part title="What the team built it with">
        <Points items={[
          ["Mobile app:", "Flutter, with flutter_tts for speech"],
          ["API server:", "Go, REST, JWT and bcrypt"],
          ["Admin dashboard:", "Next.js and TypeScript"],
          ["Data and payments:", "PostgreSQL and Midtrans"],
          ["Threat modeling and load testing:", "STRIDE, OWASP Threat Dragon and Grafana k6"],
        ]} />
      </Part>
    </CaseStudy>
  );
}
