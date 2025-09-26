/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */
const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];


// Dichiara la funzione qui.
function trovaParole(array, lettera) {
    const arrayFinale = []
    for (let i = 0; i < array.length; i++) {
        if (array[i][0] === lettera) {
            arrayFinale.push(array[i]);
        }
    }
    return arrayFinale;
}


// Invoca la funzione qui e stampa il risultato in console
console.log(trovaParole(names, "A"));




//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]