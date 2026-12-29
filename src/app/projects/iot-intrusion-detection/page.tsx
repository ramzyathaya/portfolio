import { CaseStudy, caseMetadata, Part, Steps } from "@/components/case/CaseStudy";
import { Architecture, DatasetChart, ResultsChart } from "@/components/case/IdsFigures";
import { TrafficDiagram } from "@/components/TrafficDiagram";
import { publication } from "@/data/education";

const slug = "iot-intrusion-detection";
export const metadata = caseMetadata(slug);

export default function Page() {
  return (
    <CaseStudy slug={slug} fullTitle={publication.title} visual={<TrafficDiagram />}
      facts={[["Type", "Master’s research, 2026"], ["Role", "First author"], ["Publication", `Accepted at ${publication.venue}`], ["Tools", "Python, PyTorch, NVIDIA L4 GPU"]]}>
      <Part title="Research background">
        <p>Homes, factories and hospitals connect more IoT devices every year, and each one is a possible way in for an attacker. Many of these devices are too small to run security software, so attacks are often detected by watching network traffic instead.</p>
      </Part>
      <Part title="The problem: labels are expensive">
        <p>Most strong intrusion detection models learn from traffic where every example has been labeled by an expert. In a working network, that takes time and has to be repeated as traffic changes.</p>
        <p className="font-semibold">Can a model that sees only part of the labels come close to one that sees all of them?</p>
      </Part>
      <Part title="Dataset: CIC IoT-DIAD 2024">
        <p>The dataset was collected from a controlled network of 105 IoT devices and 33 attacks. I used 374,944 flows in eight classes, each described by numerical features. Flow ID and IP addresses were removed so the model could not simply memorize who was attacking.</p>
        <DatasetChart />
        <p className="text-muted">The six largest classes were capped at 60,000 flows. Web and BruteForce stayed small, which makes them the harder test. The split was about 64% training, 16% validation and 20% test.</p>
      </Part>
      <Part title="Method: learn from confident guesses">
        <p>The model first learns from a small labeled set, then predicts labels for the rest. A predicted label, called a pseudo-label, is kept only if it passes two checks:</p>
        <ul className="dash">
          <li>The model’s confidence is at least 0.90</li>
          <li>Its normalized entropy, a measure of uncertainty, is at most 0.35</li>
        </ul>
        <p className="text-muted">The same limits were used in every experiment and were not tuned on the test set. I tested starting points of 10%, 20% and 30% labeled data.</p>
      </Part>
      <Part title="Model architecture">
        <Architecture />
        <p className="text-muted">The network is deliberately small, with two convolution layers. Dropout is 0.25.</p>
      </Part>
      <Part title="Training workflow">
        <Steps items={[
          ["Set the test data aside", "It is used only once, after every training decision has been made."],
          ["Train on the labeled part", "The first model sees only 10%, 20% or 30% of the training labels."],
          ["Predict the unlabeled flows", "Predictions that pass both checks become pseudo-labels, up to 20,000 per class in each round."],
          ["Train again from scratch", "A new model learns from the original labels plus the accepted pseudo-labels."],
          ["Repeat, then stop", "Training runs for at most three rounds, or stops when fewer than 200 new labels are accepted."],
          ["Test once", "The final model is measured on 74,989 flows it has never seen."],
        ]} />
      </Part>
      <Part title="Results: 70% fewer labels, almost the same score">
        <p>With 30% of the labels, the model reached 99.72% Macro-F1, against 99.78% for the same network trained on every label. Macro-F1 gives each class equal weight, so rare attacks count as much as common ones.</p>
        <ResultsChart />
        <ul className="dash">
          <li>Of the 167,614 pseudo-labels accepted in the 30% setting, 99.94% were correct</li>
          <li>Web was the hardest class, with 0.97 precision and 0.99 recall</li>
          <li>Tree-based models scored higher with all labels, which suggests the classes in this dataset are easy to separate</li>
        </ul>
      </Part>
      <Part title="Limitations and future work">
        <ul className="dash">
          <li><span><strong className="font-semibold">Known attacks only.</strong> This is a closed-set test, so the results do not show that the model can detect new types of attack.</span></li>
          <li><span><strong className="font-semibold">The gain from pseudo-labels is not isolated.</strong> The paper does not compare against the same network trained on only the 30% labeled part, so these results show label efficiency, not how much pseudo-labeling adds.</span></li>
          <li><span><strong className="font-semibold">One dataset.</strong> Training and test data come from the same source. Other networks may give lower scores.</span></li>
          <li><span><strong className="font-semibold">Time may give hints.</strong> The timestamp was kept as a feature and may reveal when an attack was recorded.</span></li>
        </ul>
        <p className="text-muted">Next steps are to split the data by time, hold out whole attack families and devices, test on other datasets, and measure speed on real gateway hardware.</p>
      </Part>
      <Part title="Publication">
        <p className="font-semibold">{publication.title}</p>
        <p className="text-muted">{publication.authors.join(", ")}. {publication.status}, {publication.venue}.</p>
        {publication.paperUrl ? <div><a className="btn btn-main" href={publication.paperUrl}>Read the paper</a></div> : <p className="text-muted">A link will be added here once the paper is available online.</p>}
      </Part>
    </CaseStudy>
  );
}
