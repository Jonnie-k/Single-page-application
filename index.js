const searchForm = document.getElementById('search-form');
const resultContainer = document.getElementById('result-container');
const errorDiv = document.getElementById('error-message');

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const word = document.getElementById('search-input').value;
    fetchWordData(word);
});

async function fetchWordData(word) {
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        
        if (!response.ok) throw new Error("Word not found. Try another!");

        const data = await response.json();
        displayResults(data[0]);
    } catch (err) {
        showError(err.message);
    }
}

function displayResults(data) {
    errorDiv.classList.add('hidden');
    resultContainer.classList.remove('hidden');

    // Basic Info
    document.getElementById('display-word').innerText = data.word;
    document.getElementById('phonetic').innerText = data.phonetic || '';

    // Definitions Logic
    const defSection = document.getElementById('definitions');
    defSection.innerHTML = ''; // Clear previous
    
    data.meanings.forEach(meaning => {
        const div = document.createElement('div');
       div.innerHTML = `
    <p class="part-of-speech">${meaning.partOfSpeech}</p>
    <p class="definition">${meaning.definitions[0].definition}</p>
    ${meaning.definitions[0].example ? `<p class="example">"${meaning.definitions[0].example}"</p>` : ''}
`;
        defSection.appendChild(div);
    });
    // Synonyms Logic
const synonymsList = document.getElementById('synonyms-list');
const allSynonyms = data.meanings[0].synonyms;

if (allSynonyms && allSynonyms.length > 0) {
    synonymsList.innerText = allSynonyms.join(', ');
} else {
    synonymsList.innerText = "No synonyms found.";
}

    // Audio Logic
    const audioSrc = data.phonetics.find(p => p.audio)?.audio;
    const audioBtn = document.getElementById('audio-btn');
    if (audioSrc) {
        audioBtn.style.display = "block";
        audioBtn.onclick = () => new Audio(audioSrc).play();
    } else {
        audioBtn.style.display = "none";
    }
}

function showError(msg) {
    resultContainer.classList.add('hidden');
    errorDiv.classList.remove('hidden');
    errorDiv.innerText = msg;
}