import { CaseStudy, caseMetadata, Part, Steps } from "@/components/case/CaseStudy";
import { LoadTestChart, SystemDiagram, ThreatTable } from "@/components/case/PaymeFigures";
import { PaymeScreens } from "@/components/PaymeScreens";

const slug = "payme-qris-audio";
export const metadata = caseMetadata(slug);

export default function Page() {
  return (
    <CaseStudy slug={slug} visual={<PaymeScreens />}
      facts={[["Type", "Bachelor’s final project, 2025"], ["Team", "Three students"], ["My focus", "Payment verification, threat modeling, testing"], ["Users", "Small merchants in Indonesia"]]}>
      <Part title="What PayMe does">
        <p>QRIS is Indonesia’s national standard for QR payments. PayMe helps small shops accept QRIS safely: the cashier enters an amount, the app shows a code for that sale only, and the phone announces in Indonesian when the payment has succeeded.</p>
        <p className="text-muted">We built it as a team of three. I designed the verification workflow, applied the threat model, validated the system through testing, and documented the risks and limitations.</p>
      </Part>
      <Part title="The problem: a screenshot is not proof">
        <p>Many shops use one printed QR code for every sale. The buyer types the amount and shows a success screen, which can be edited or faked. Checking the bank balance for each sale is too slow during busy hours.</p>
      </Part>
      <Part title="System architecture">
        <SystemDiagram />
        <p className="text-muted">The cashier’s app never contacts the payment gateway or database directly. It goes through the API server, which holds the transaction status. The admin dashboard is a separate web app that uses the same database.</p>
      </Part>
      <Part title="Payment verification workflow">
        <Steps items={[
          ["The cashier enters the amount", "The app sends it to the server with the cashier’s signed session token (JWT)."],
          ["The server requests a new QRIS code", "The amount is fixed in the code, and the transaction is stored as pending."],
          ["The customer scans and pays", "The gateway reports the payment, and the server marks the transaction as successful."],
          ["The app checks the status", "It asks the server about this transaction, not the customer’s phone."],
          ["The phone says it out loud", "Text-to-speech says “uang masuk”, meaning “money received”, followed by the amount in rupiah."],
        ]} />
      </Part>
      <Part title="Security considerations">
        <p>I used STRIDE to look for ways each part of the system could be abused. These are the main threats and the mitigation the design specifies for each.</p>
        <ThreatTable />
        <p className="text-muted">This is a design-stage threat model from the project report, not an independent penetration test. Encrypted token storage and app code obfuscation were identified as further work.</p>
      </Part>
      <Part title="Testing and validation">
        <ul className="dash">
          <li>All 63 alpha-test scenarios passed</li>
          <li>30 people took part in the beta-test questionnaire</li>
          <li>The k6 load test was run 30 times, and 28 runs finished with no failed requests</li>
          <li>The report describes a peak of 75 virtual users for run 30, against a server on the local machine. It does not record the peak for the other runs</li>
        </ul>
        <LoadTestChart />
        <p>The load tests also found a limit. In run 22, 18.27% of requests failed and responses slowed sharply, so the system would need more capacity before handling heavy traffic.</p>
      </Part>
      <Part title="Technologies used by the team">
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {[["Mobile app", "Flutter, with flutter_tts for speech"], ["API server", "Go, REST, JWT, bcrypt"], ["Admin dashboard", "Next.js, TypeScript"], ["Data and payments", "PostgreSQL, Midtrans"], ["Threat modeling", "STRIDE, OWASP Threat Dragon"], ["Load testing", "Grafana k6"]].map(([k, v]) => <div key={k}><dt className="font-semibold">{k}</dt><dd className="text-muted">{v}</dd></div>)}
        </dl>
      </Part>
    </CaseStudy>
  );
}
