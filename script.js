
// Message dans la console
console.log("Bienvenue sur le portfolio de Mouhamed Thiaw !");

// Navigation fluide
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        console.log("Navigation vers :", link.textContent);
    });
});

// Galerie du projet Santé-Plus

const imagesSantePlus = [
    {
        src: "images/MainFormSantePlus.png",
        titre: "Menu principal"
    },
    {
        src: "images/LoginFormsSantePlus.png",
        titre: "Interface de connexion"
    },
    {
        src: "images/MedecinFromSantePlus.png",
        titre: "Gestion des médecins"
    },
    {
        src: "images/ReceptionnisteFormSantePlus.png",
        titre: "Gestion des réceptionnistes"
    },
    {
        src: "images/RendezVousFormSantePlus.png",
        titre: "Gestion des rendez-vous"
    },
    {
        src: "images/UtilisateursFormsSantePlus.png",
        titre: "Gestion des utilisateurs"
    }
];

let indexSantePlus = 0;

function changerImageSantePlus(direction) {

    indexSantePlus += direction;

    if (indexSantePlus >= imagesSantePlus.length) {
        indexSantePlus = 0;
    }

    if (indexSantePlus < 0) {
        indexSantePlus = imagesSantePlus.length - 1;
    }

    const image = imagesSantePlus[indexSantePlus];

    document.getElementById("santeplus-image").src =
        image.src;

    document.getElementById("santeplus-image").alt =
        image.titre;

    document.getElementById("santeplus-caption").textContent =
        image.titre;

    document.getElementById("santeplus-counter").textContent =
        `${indexSantePlus + 1} / ${imagesSantePlus.length}`;
}