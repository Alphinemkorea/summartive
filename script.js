// ===============================
// Page Elements
// ===============================
const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const resultDiv = document.getElementById("result");
const toggleBtn = document.getElementById("toggleTheme");

// ===============================
// 🌙 Load Saved Theme
// ===============================
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️";
}

// ===============================
// 🌙 Toggle Dark Mode
// ===============================
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "🌙";
  }
});

// ===============================
// 🔍 Handle Search
// ===============================
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const word = input.value.trim();

  // ❌ Empty input
  if (!word) {
    showError("Please enter a word.");
    return;
  }

  // ⏳ Loading
  resultDiv.innerHTML = `<p class="loading">Searching...</p>`;

  // 🌐 Fetch API
  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Word not found. Try another.");
      }
      return response.json();
    })
    .then((data) => {
      displayWord(data[0]);
    })
    .catch((error) => {
      showError(error.message);
    });
});

// ===============================
// 📊 Display Word Data
// ===============================
function displayWord(data) {
  const word = data.word || "N/A";
  const phonetic = data.phonetic || "N/A";

  const meaning = data.meanings?.[0];
  const definition = meaning?.definitions?.[0]?.definition || "No definition available";
  const partOfSpeech = meaning?.partOfSpeech || "N/A";

  const synonyms = meaning?.synonyms?.length
    ? meaning.synonyms.join(", ")
    : "No synonyms available";

  // 🔊 Audio
  const audio = data.phonetics?.find(p => p.audio)?.audio;

  resultDiv.innerHTML = `
    <div class="fade-in">
      <h2>${word}</h2>

      <p><span class="label">Pronunciation:</span> ${phonetic}</p>
      <p><span class="label">Part of Speech:</span> ${partOfSpeech}</p>

      <div class="divider"></div>

      <p><span class="label">Definition:</span> ${definition}</p>

      <p class="synonyms">
        <span class="label">Synonyms:</span> ${synonyms}
      </p>

      ${audio ? `<audio controls src="${audio}"></audio>` : ""}
    </div>
  `;
}

// ===============================
// ❌ Error Handler
// ===============================
function showError(message) {
  resultDiv.innerHTML = `
    <div class="error fade-in">
      ${message}
    </div>
  `;
}