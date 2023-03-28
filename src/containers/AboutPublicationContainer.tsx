import AboutPublicationList from "@/components/AboutPublicationList";
import { Publication } from "@/components/HomePublicationItem";

export default function AboutPublicationContainer() {
  const publications: Publication[] = [
    { venue: "emnlp 2022", title: "KOLD: Korean Offensive Language Dataset" },
    { venue: "emnlp 2022 workshop", title: "Analyzing Norm Violations in Real-Time Live-Streaming Chat" },
    {
      venue: "acl 2022",
      title: "Good Examples Make a Faster Learner: Simple Demonstration-based Learning for Low-resource NER",
    },
    {
      venue: "big bench",
      title: "Beyond the Imitation Game: Quantifying and extrapolating the capabilities of language mo",
    },
    { venue: "emnlp 2021", title: "Dimensional Emotion Detection from Categorical Emotion" },
    { venue: "acl 2020 workshop", title: "BEEP! Korean Corpus of Online News Comments for Toxic Speech Detection" },
  ];

  return <AboutPublicationList publications={publications} />;
}
