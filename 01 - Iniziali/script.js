/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */
const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];


// Dichiara la funzione qui.
function fArrayGenerator(array) {
    const arrayFinale = [];
    for (let i = 0; i < array.length; i++) {
        arrayFinale.push(array[i][0]);
    }
    return arrayFinale;
}


// Invoca la funzione qui e stampa il risultato in console
console.log(fArrayGenerator(names));



//Risultato atteso: ["A", "L", "M", "A", "G", "A"]