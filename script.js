const STOP_WORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "your", "will", "have",
  "are", "you", "our", "not", "but", "all", "can", "was", "has", "more", "about",
  "their", "which", "who", "when", "what", "how", "into", "over", "after", "such",
  "also", "they", "them", "been", "being", "than", "other", "must", "should",
  "would", "could", "ability", "experience", "working", "work", "team", "role",
  "job", "position", "company", "strong", "skills", "skill", "years", "year",
  "including", "required", "preferred", "using", "across", "within", "well",
  "good", "great", "plus", "etc", "like", "make", "help", "support", "new"
]);

const resumeInput = document.getElementById("resumeText");
const jobInput = document.getElementById("jobText");
const analyzeBtn = document.getElementById("analyzeBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");
const resultsSection = document.getElementById("results");
const matchScoreEl = document.getElementById("matchScore");
const scoreLabelEl = document.getElementById("scoreLabel");
const scoreSummaryEl = document.getElementById("scoreSummary");
const matchedCountEl = document.getElementById("matchedCount");
const missingCountEl = document.getElementById("missingCount");
const matchedContainer = document.getElementById("matchedKeywords");
const missingContainer = document.getElementById("missingKeywords");

function extractKeywords(text) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^[-.]+|[-.]+$/g, ""))
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w) && !/^\d+$/.test(w));

  return new Set(words);
}

function renderTags(container, words) {
  container.innerHTML = "";
  if (words.length === 0) {
    const empty = document.createElement("span");
    empty.style.color = "#64748b";
    empty.style.fontSize = "0.9rem";
    empty.textContent = "None found.";
    container.appendChild(empty);
    return;
  }

  words.forEach((word) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = word;
    container.appendChild(span);
  });
}

function analyzeMatch() {
  const resumeText = resumeInput.value.trim();
  const jobText = jobInput.value.trim();

  if (!resumeText || !jobText) {
    alert("Please paste both your resume and the job description.");
    return;
  }

  const resumeWords = extractKeywords(resumeText);
  const jobWords = extractKeywords(jobText);

  const matched = [];
  const missing = [];

  jobWords.forEach((word) => {
    if (resumeWords.has(word)) {
      matched.push(word);
    } else {
      missing.push(word);
    }
  });

  matched.sort();
  missing.sort();

  const total = jobWords.size;
  const score = total === 0 ? 0 : Math.round((matched.length / total) * 100);

  matchScoreEl.textContent = `${score}%`;
  matchedCountEl.textContent = matched.length;
  missingCountEl.textContent = missing.length;

  if (score >= 70) {
    scoreLabelEl.textContent = "Strong Match";
    scoreSummaryEl.textContent = "Your resume covers most of the keywords found in this job description.";
  } else if (score >= 40) {
    scoreLabelEl.textContent = "Moderate Match";
    scoreSummaryEl.textContent = "You have a solid foundation. Consider adding relevant missing keywords truthfully.";
  } else {
    scoreLabelEl.textContent = "Low Match";
    scoreSummaryEl.textContent = "Your resume is missing many keywords from this description. Tailoring it could help.";
  }

  renderTags(matchedContainer, matched);
  renderTags(missingContainer, missing.slice(0, 40));

  resultsSection.classList.remove("hidden");
  resultsSection.scrollIntoView({ behavior: "smooth" });
}

analyzeBtn.addEventListener("click", analyzeMatch);

sampleBtn.addEventListener("click", () => {
  resumeInput.value = `Experienced Frontend Developer skilled in JavaScript, HTML, CSS, React, Git, REST APIs, and responsive design. Built accessible web applications and collaborated with cross-functional agile teams using Jira and GitHub.`;
  jobInput.value = `We are seeking a Frontend Developer proficient in JavaScript, TypeScript, React, HTML, CSS, Tailwind, Git, REST APIs, automated testing, and responsive design. Experience with Agile workflows and CI/CD pipelines is a plus.`;
  analyzeMatch();
});

clearBtn.addEventListener("click", () => {
  resumeInput.value = "";
  jobInput.value = "";
  resultsSection.classList.add("hidden");
});
