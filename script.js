const calendrier = document.getElementById("calendar");

const modeTest = false;
const jourTest = 24;

const aujourdHui = new Date();

const moisActuel = aujourdHui.getMonth(); // Décembre = 11

const jourActuel = modeTest
    ? jourTest
    : (moisActuel === 11 ? aujourdHui.getDate() : 0);

//const aujourdHui = new Date();

//const jourActuel = modeTest
//    ? jourTest
//    : aujourdHui.getDate();

if (!modeTest && moisActuel !== 11) {

    document.getElementById("message").innerHTML =
        "🎄 Le calendrier de l'Avent ouvrira ses portes le 1er décembre ! 🎄";
}

for (let i = 1; i <= 24; i++) {

    const caseJour = document.createElement("div");

    caseJour.textContent = i;

    if (i <= jourActuel) {

        caseJour.classList.add("case");

        caseJour.addEventListener("click", () => {

            document.getElementById("jourTitre").textContent =
                `🎁 Jour ${i}`;

            document.getElementById("enigmeTexte").textContent =
                enigmes[i - 1];

            document
                .getElementById("popup")
                .classList.add("show");
        });

    } else {

        caseJour.classList.add(
            "case",
            "locked"
        );

        caseJour.textContent = "🔒";
    }

    calendrier.appendChild(caseJour);
}

document
    .getElementById("close")
    .addEventListener("click", fermerPopup);

document
    .getElementById("popup")
    .addEventListener("click", (e) => {

        if (e.target.id === "popup") {
            fermerPopup();
        }
    });

function fermerPopup() {
    document
        .getElementById("popup")
        .classList.remove("show");
}