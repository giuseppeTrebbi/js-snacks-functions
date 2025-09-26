/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */
const word = 'javascript';


// Dichiara la funzione qui.
function contaVocali(word) {
    const vocali = "aeiouy";
    const lowerWord = word.toLowerCase()
    let counter = 0;

    for (let i = 0; i < lowerWord.length; i++) {
        if(vocali.includes(lowerWord[i])) {
            counter++;
        }
    }
    return counter;
}


// Invoca la funzione qui e stampa il risultato in console
console.log(contaVocali(word));



//Risultato atteso se si passa 'javascript': 3 (a, a, i)