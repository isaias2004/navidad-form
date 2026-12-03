/* ==============================
   CONFIGURACIÓN
============================== */

// Más adelante vamos a colocar aquí
// la URL de Google Apps Script.

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwch86b9x7Rg1ygr-sjfxGb5XVc63SmVOsvr6wKKoLud6CHhk7e05wTd6-Xfqs35ghS8g/exec";


/* ==============================
   ELEMENTOS
============================== */

const form = document.getElementById("registrationForm");
const submitButton = document.getElementById("submitButton");
const successMessage = document.getElementById("successMessage");


/* ==============================
   ENVÍO DEL FORMULARIO
============================== */

form.addEventListener("submit", async function (event) {

  event.preventDefault();

  // Validar los campos
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  // Obtener los datos
  const formData = new FormData(form);

  const inscripcion = {
    nombre: formData.get("nombre").trim(),
    edad: formData.get("edad"),
    telefono: formData.get("telefono").trim(),
    email: formData.get("email").trim(),
    asistencia: formData.get("asistencia")
  };

  // Evitar edades inválidas
  if (
    Number(inscripcion.edad) < 1 ||
    Number(inscripcion.edad) > 120
  ) {
    alert("Por favor, ingresá una edad válida.");
    return;
  }

  // Comprobar que exista la conexión
  if (!GOOGLE_SCRIPT_URL) {
    alert("Todavía estamos configurando el formulario. ¡Ya casi está!");
    return;
  }

  // Estado de carga
  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "Enviando...";

  try {

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
      },
      body: new URLSearchParams(inscripcion)
    });

    // En modo no-cors el navegador no permite leer
    // la respuesta de Google Apps Script.
    // La resolución de fetch no garantiza por sí sola
    // que Google haya guardado los datos.

    mostrarExito();

  } catch (error) {

    console.error("Error al enviar la inscripción:", error);

    alert(
      "No pudimos enviar tu inscripción. " +
      "Por favor, revisá tu conexión e intentá nuevamente."
    );

    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "Enviar inscripción";

  }

});


/* ==============================
   MOSTRAR CONFIRMACIÓN
============================== */

function mostrarExito() {

  form.style.display = "none";

  document.querySelector(".form-divider").style.display = "none";

  successMessage.hidden = false;

  if (window.lucide) {
    lucide.createIcons();
  }

}