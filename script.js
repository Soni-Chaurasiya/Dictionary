const button = document.querySelector("button");
const input = document.querySelector("input");
const resultDiv = document.querySelector(".result");

button.addEventListener("click", (e)=> {
    e.preventDefault();
    getWordInfo(input.value);
})

const getWordInfo = async (word) => {
    try{
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        const data = await response.json();

        let definitions = data[0].meanings[0].definitions[0];
        resultDiv.innerHTML = `
        <h2><strong>Word: </strong>${data[0].word}</h2>
        <p class="partOfSpeech">${data[0].meanings[0].partOfSpeech}</p>
        <p><strong>Meaning: </strong>${definitions.definition === undefined? "Not Found": definitions.definition}</p>
        <p><strong>Example: </strong>${definitions.example === undefined? "Not Found": definitions.example}</p>
        <p><strong>Antonyms: </strong></p>
        `;
        if(definitions.antonyms.length === 0){
            resultDiv.innerHTML +=`<span>Not Found</span>`;
        }else{
            for(let i=0; i<definitions.antonyms.length; i++){
                resultDiv.innerHTML += `<li>${definitions.antonyms[i]}</li>`; 
            }
        }

        resultDiv.innerHTML += `<div><a href="${data[0].sourceUrls}" target="_blank">Read More</a></div>`;

    }catch(e){
        resultDiv.innerHTML = `<p>Sorry, the word could not be found!</p>`
    }



}