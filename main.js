/* ==============================
   CONFIGURACIÓN
============================== */

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwMXY2JX9-2Tfq0AxFefPmERXzskHCiSqxeFCkY0QDW7VAD3FlIP9lLZvLWNHIOEhLbzA/exec";


/* ==============================
   ELEMENTOS
============================== */

const form = document.getElementById("registrationForm");
const submitButton = document.getElementById("submitButton");
const successMessage = document.getElementById("successMessage");


/* ==============================
   ENVÍO DEL FORMULARIO
============================== */

form.addEventListener("submit", async function(event) {

  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);

  const inscripcion = {
    nombre: formData.get("nombre").trim(),
    apellido: formData.get("apellido").trim(),
    edad: formData.get("edad"),
    celular: formData.get("celular").trim(),
    origen: formData.get("origen"),
    invitado: document.getElementById("invitado").value.trim()
  };

  if (
    !inscripcion.nombre ||
    !inscripcion.apellido ||
    !inscripcion.celular ||
    !inscripcion.origen
  ) {
    alert("Por favor, completá todos los campos.");
    return;
  }

  const edad = Number(inscripcion.edad);

  if (!Number.isInteger(edad) || edad < 1 || edad > 120) {
    alert("Por favor, ingresá una edad válida.");
    return;
  }

  submitButton.disabled = true;

  const buttonText = submitButton.querySelector("span");
  const originalText = buttonText.textContent;

  buttonText.textContent = "Enviando inscripción...";

  try {

    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
      },
      body: new URLSearchParams(inscripcion)
    });

    /*
      IMPORTANTE:
      Con no-cors no podemos leer la respuesta de Google.
      La comprobación definitiva es verificar el registro
      directamente en Google Sheets.
    */

    mostrarExito();

  } catch (error) {

    console.error("Error al enviar:", error);

    alert(
      "No pudimos completar el envío. " +
      "Revisá tu conexión e intentá nuevamente."
    );

    submitButton.disabled = false;
    buttonText.textContent = originalText;

  }

});


/* ==============================
   CONFIRMACIÓN
============================== */

function mostrarExito() {

  form.style.display = "none";

  const divider = document.querySelector(".form-divider");

  if (divider) {
    divider.style.display = "none";
  }

  successMessage.hidden = false;

  if (window.lucide) {
    lucide.createIcons();
  }

  successMessage.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

}