
localStorage.setItem("volume", "80");
localStorage.setItem("notifiche", "attive");
localStorage.setItem("lingua", "IT");

localStorage.removeItem("volume");

localStorage.setItem("tema", "chiaro");
const temaAttivo = (localStorage.getItem("tema"));
console.log(temaAttivo);

localStorage.setItem("colore", "rosso");
localStorage.setItem("nome-utente", "Marianna");
localStorage.clear();

const prodotto = {
    nome: "penna",
    prezzo: 2
}
const prodottoStringa = JSON.stringify(prodotto);
console.log(prodottoStringa);

const prodottoArray = JSON.parse(prodottoStringa);
console.log(prodottoArray.prezzo);