const form = document.getElementById('searchForm');
const input = document.getElementById('wordInput');
const resultsDiv = document.getElementById('results');


form.addEventListener('submit', function(event) {
  event.preventDefault();
  const word = input.value.trim().toLowerCase();
  

  if(word === "") {
    resultsDiv.innerHTML = `<p class="error-msg">Please enter a word before searching.</p>`;
    return;
  }
  
  getWordFromAPI(word);
});


function getWordFromAPI(word) {
  resultsDiv.innerHTML = '<p class="info">Loading...</p>';
  const apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

  fetch(apiUrl)
 .then(function(response) {
    if (!response.ok) {
      throw new Error('Word not found');
    }
    return response.json();
  })
 .then(function(data) {
    displayWordData(data[0]);
  })
 .catch(function(error) {
    
    resultsDiv.innerHTML = `<p class="error-msg">Sorry, we couldn't find "${word}". Please check spelling.</p>`;
    console.error("Fetch Error:", error); // for debugging
  });
}


function displayWordData(data) {

  let word = data.word || "N/A";
  let phonetic = data.phonetic || "Not available";
  

  if(!data.meanings || data.meanings.length === 0) {
    resultsDiv.innerHTML = `<p class="error-msg">No definition found for "${word}".</p>`;
    return;
  }

  let meaningObj = data.meanings[0];
  let partOfSpeech = meaningObj.partOfSpeech || "N/A";
  
  
  let defObj = meaningObj.definitions[0] || {};
  let definition = defObj.definition || "No definition available";
  let example = defObj.example || "No example provided";
  
  
  let synonyms = defObj.synonyms || [];
  let synonymsText = synonyms.length > 0 ? synonyms.join(', ') : "No synonyms available";

  
  let html = `
    <h2 class="word-header">${word}</h2>
    <p class="result-item"><strong>Pronunciation:</strong> ${phonetic}</p>
    <p class="result-item"><strong>Part of Speech:</strong> ${partOfSpeech}</p>
    <p class="result-item"><strong>Definition:</strong> ${definition}</p>
    <p class="result-item"><strong>Example:</strong> ${example}</p>
    <p class="result-item"><strong>Synonyms:</strong> ${synonymsText}</p>
  `;

  resultsDiv.innerHTML = html;
}