const KB: { keys: string[]; reply: string }[] = [
  {
    keys: ["project", "projects", "built", "build"],
    reply:
      "My top project is field-tested firmware for a solar-powered agricultural sensor — deployed right now at PAAL Lab. I've also built a Vision + Data Intelligence chatbot platform (YOLOv8 + FastAPI) and an EEG-based seizure detection platform. Want details on any of those?",
  },
  {
    keys: ["firmware", "esp32", "battery", "lifepo4", "iot hardware"],
    reply:
      "That's the LiFePO4 field monitoring firmware — ESP32-C3 based, with state-of-charge estimation and a hysteresis-based low-power cutoff. It's genuinely deployed in the field, not just a demo. Check the Projects section for the repo link!",
  },
  {
    keys: ["vision", "chatbot platform", "yolo", "computer vision"],
    reply:
      "The Vision + Data Intelligence Chatbot Platform lets you ask natural-language questions over images and video. Built with YOLO + OpenCV for detection and FastAPI for the backend, architected for 25,000+ dataset records. It's public on GitHub!",
  },
  {
    keys: ["eeg", "neural", "seizure", "brain", "signal"],
    reply:
      "That's the Neural Signal Intelligence Platform — EEG-based seizure detection trained on the CHB-MIT Scalp EEG Database, with a Random Forest classifier and SHAP explainability. Also public on GitHub!",
  },
  {
    keys: ["experience", "work history", "job", "role", "career"],
    reply:
      "Currently an ML & IoT Research Engineer at PAAL Lab, University of Missouri, plus a Teaching Assistant for Business Finance. Before that: Research Assistant at VIT and a Web Developer internship at Ethnus. Full breakdown in the Experience section!",
  },
  {
    keys: ["skill", "skills", "tech stack", "technologies", "know"],
    reply:
      "Core stack is Python, C++, and TypeScript, plus FastAPI/Flask for backends, PyTorch/scikit-learn for ML, ESP32 for embedded work, and React/Next.js on the frontend.",
  },
  {
    keys: ["certification", "certifications", "certs", "certified"],
    reply:
      "10 certifications — strongest is AWS Certified Cloud Practitioner, plus IoT, Ethical AI, and Threat Modeling. Full list in the Certifications section!",
  },
  {
    keys: ["education", "degree", "university", "college", "bachelor", "master"],
    reply:
      "Master's in Computer Science at the University of Missouri (2025–2027), and a Bachelor's in Computer Science and Engineering from Vellore Institute of Technology (2021–2025).",
  },
  {
    keys: ["contact", "email", "reach", "hire", "linkedin", "connect"],
    reply:
      "Email or LinkedIn is fastest — both are linked in the Contact section. Open to internships, research collabs, and full-time roles!",
  },
  { keys: ["hello", "hi", "hey"], reply: "Hey there! Ask me about projects, experience, skills, or how to get in touch." },
  { keys: ["thank", "thanks"], reply: "Anytime! Let me know if there's anything else." },
  {
    keys: ["intern", "internship", "hiring", "available"],
    reply:
      "Yes — open to both SDE internships and full-time engineering roles, especially backend systems, cloud, and applied ML. Reach out via the Contact section!",
  },
];

const FALLBACK =
  "Good question — I don't have a canned answer for that one. Try asking about projects, experience, skills, certifications, education, or how to get in touch.";

export function findReply(text: string): string {
  const t = text.toLowerCase();
  // Match whole words (optional plural), so "this" or "hiring" are not read as "hi".
  const matches = (key: string) => new RegExp(`\\b${key}(s|es)?\\b`).test(t);
  let best: { reply: string; score: number } | undefined;
  for (const entry of KB) {
    const score = entry.keys.filter(matches).reduce((sum, key) => sum + key.length, 0);
    if (score && (!best || score > best.score)) best = { reply: entry.reply, score };
  }
  return best ? best.reply : FALLBACK;
}
