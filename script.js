const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

renderTeam(teamMembers);

function renderTeam(listaMembri) {
  const contenitore = document.querySelector(".container");

  let card = "";
  for (const member of listaMembri) {
    card += creazioneCard(member)
  }
  contenitore.innerHTML = card;
}

function creazioneCard(member) {
  return `<div class="card">
    <div class="card-image">
      <img src="./ourteam/assets/${member.img}" alt="${member.name}">
    </div>
    <div class="card-text">
      <h3>${member.name}</h3>
      <p>${member.role}</p>
      <p><a href="${member.email}">${member.email}</a></p>
    </div>
  </div>`
}

const form = document.getElementById("informazioni");
const nameField = document.getElementById("name");
const roleField = document.getElementById("role");
const imageField = document.getElementById("img");
const emailField = document.getElementById("email");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const name = nameField.value;
  const role = roleField.value;
  const img = imageField.value;
  const email = emailField.value;
  if (!name || !role || !img || !email) {
    alert("Ci sono campi mancanti");
    return;
  }

  const newMember = {
    name,
    role,
    img,
    email,
  }


  teamMembers.push(newMember);
  renderTeam(teamMembers);
})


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