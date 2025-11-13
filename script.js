let apprenants = []

fetch("apprenants.json")
    .then(res => res.json())
    .then(data => {
        apprenants = JSON.parse(localStorage.getItem("apprenants")) || data.apprenants;
        afficherApprenants()
    })
    .catch(err => console.log("ERROR JSON :", err))



document.getElementById("form").addEventListener("submit", ajouterApprenants)

function afficherApprenants() {
    const listApprenants = document.getElementById("container")
    listApprenants.innerHTML = '';
    apprenants.forEach(apprn => {
        const card = document.createElement("div")
        card.classList.add("span")
        card.innerHTML = `
                     <div class="card">
                        <img class="profil" src="${apprn.urlPhoto}" alt="">
                       <div class="info">
                             <p id="nom"><span>Nom</span> : ${apprn.nom}</p>
                        <p id="prenom"><span>Prenom</span> : ${apprn.prenom}</p>
                        <p id"email"><span>Email</span> : ${apprn.email}</p>
                        <p id="age"><span>age</span> : ${apprn.age}</p>
                       </div>
                    </div>
               
            `;

        listApprenants.appendChild(card)
    })
}




var modal = document.getElementById("myModal")

var btn = document.getElementById("btn-modal")
var span = document.getElementsByClassName("close")[0];

btn.onclick = function () {
    modal.style.display = "block";
}

span.onclick = function () {
    modal.style.display = "none";
}
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}




function ajouterApprenants(apr) {
    apr.preventDefault()
    
    const aprenant = {
        nom: document.getElementById("nom").value,
        prenom: document.getElementById("prenom").value,
        email: document.getElementById("email").value,
        age: document.getElementById("age").value,
        // urlPhoto: 
    }   

    apprenants.push(aprenant)
    
    localStorage.setItem("apprenants", JSON.stringify(apprenants))

    document.getElementById("form").reset()
    afficherApprenants()
    modal.style.display = "none"
}

