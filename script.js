const CODICE_SEGRETO = "3331";

const inputCodice = document.getElementById("codice");
const btnVerifica = document.getElementById("verifica");
const messaggio = document.getElementById("messaggio");
const btnSuccessivo = document.getElementById("successivo");

btnVerifica.addEventListener("click", function() {
    if (inputCodice.value === CODICE_SEGRETO) {
        messaggio.textContent = "Codice corretto! Ora puoi avanzare.";
        messaggio.style.color = "green";
        btnSuccessivo.disabled = false;
    } else {
        messaggio.textContent = "Codice errato! Riprova.";
        messaggio.style.color = "red";
        btnSuccessivo.disabled = true;
    }
});

btnSuccessivo.addEventListener("click", function() {
    window.location.href = "vittoria.html";
});
