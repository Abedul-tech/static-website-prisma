document.getElementById("contactoForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const button = e.target.querySelector("button");
  const statusMsg = document.getElementById("statusMessage");

  // Update UI while sending
  button.disabled = true;
  button.classList.add("sending");
  button.textContent = "Enviando...";
  statusMsg.textContent = "";

  const url = "http://localhost:8080/send-mail";
  const formData = {
    nombreCompleto: e.target.nombreCompleto.value,
    email: e.target.email.value,
    mensaje: e.target.mensaje.value
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    const result = await response.text();
    console.log("Mensaje enviado:", result);

    statusMsg.textContent = "Mensaje enviado con éxito!!";
    statusMsg.style.color = "green";
    e.target.reset();
  } catch (error) {
    console.error("Error al enviar el mensaje:", error);
    statusMsg.textContent = "Hubo un error al enviar el mensaje. Intenta nuevamente.";
    statusMsg.style.color = "red";
  } finally {
    button.disabled = false;
    button.textContent = "Enviar";
    button.classList.remove("sending");
  }
});