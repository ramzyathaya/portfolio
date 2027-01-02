import { CaseStudy, caseMetadata, Part, Points, Steps } from "@/components/case/CaseStudy";
import { DatasetChart, Layers, ResultsTable } from "@/components/case/Figures";
import { LabelEvidence } from "@/components/Evidence";
import { publication } from "@/data/education";

const slug = "iot-intrusion-detection";
export const metadata = caseMetadata(slug);

export default function Page() {
  return (
    <CaseStudy slug={slug} facts={[["Type", "Master’s research, 2026"], ["Role", "First author: model, experiments, analysis and paper"], ["Publication", `Accepted at ${publication.venue}`], ["Tools", "Python, PyTorch, NVIDIA L4 GPU"]]}>
      <Part title="Every label costs an expert’s time">
        <p>Many IoT devices are too small to run security software, so attacks on them are often detected by watching network traffic. Most strong detection models learn from traffic where an expert has labeled every example, and that work has to be repeated as the traffic changes.</p>
        <p>I tested whether a model that sees only part of the labels can come close to one that sees all of them.</p>
        <LabelEvidence />
      </Part>
      <Part title="374,944 flows in eight classes">
        <p>The CIC IoT-DIAD 2024 dataset was recorded in a controlled network of 105 IoT devices under 33 attacks. I removed flow IDs and IP addresses so the model could not simply memorize who was attacking.</p>
        <DatasetChart />
        <p>The six largest classes were capped at 60,000 flows. The split was about 64% training, 16% validation and 20% test.</p>
      </Part>
      <Part title="A small network that learns from its confident guesses">
        <Layers />
        <p>The model learns from the labeled part first, then predicts labels for the rest. It keeps a prediction only when its confidence is at least 0.90 and its normalized entropy, a measure of uncertainty, is at most 0.35. Those limits were the same in every experiment and were not tuned on the test set.</p>
        <Steps items={[
          ["Set the test data aside", "It is used once, after every training decision has been made."],
          ["Train on the labeled part", "The first model sees 10%, 20% or 30% of the training labels."],
          ["Label the rest", "Predictions that pass both checks become pseudo-labels, up to 20,000 per class in each round."],
          ["Train again from scratch", "A new model learns from the original labels plus the accepted ones."],
          ["Repeat, then stop", "Training ends after three rounds, or when fewer than 200 new labels are accepted."],
          ["Test once", "The final model is measured on 74,989 flows it has never seen."],
        ]} />
      </Part>
      <Part title="30% of the labels, almost the same score">
        <p>Macro-F1 gives each class equal weight, so rare attacks count as much as common ones.</p>
        <ResultsTable />
        <Points items={[
          "Of the 167,614 pseudo-labels accepted in the 30% setting, 99.94% were correct.",
          "Web was the hardest class, with 0.97 precision and 0.99 recall.",
          "Tree-based models scored higher with all labels, which suggests the classes in this dataset are easy to separate.",
        ]} />
      </Part>
      <Part title="What the study does not show">
        <Points items={[
          ["Known attacks only.", "This is a closed-set test, so it does not show that the model can detect new types of attack."],
          ["The gain from pseudo-labels is not isolated.", "The paper does not compare against the same network trained on only the labeled 30%. The results show label efficiency, not how much pseudo-labeling adds."],
          ["One dataset.", "Training and test data come from the same source. Other networks may give lower scores."],
          ["Time may give hints.", "The timestamp was kept as a feature and may reveal when an attack was recorded."],
        ]} />
        <p>Next, I would split the data by time, hold out whole attack families and devices, test on other datasets, and measure speed on real gateway hardware.</p>
      </Part>
      <Part title="The paper">
        <p><b>{publication.title}</b></p>
        <p>{publication.authors.join(", ")}. {publication.status}, {publication.venue}.</p>
        {publication.paperUrl ? <p><a className="more" href={publication.paperUrl}>Read the paper</a></p> : <p>I will add a link here once the paper is available online.</p>}
      </Part>
    </CaseStudy>
  );
}
