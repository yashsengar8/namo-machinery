 // Initialize with your PUBLIC KEY (not secret key!)
  emailjs.init({
    publicKey: "0TAQumvv8lZI-ruD7"
  });

  const form = document.getElementById("contact-form");
  const alertBox = document.getElementById("alert-box");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm("service_90imyr8", "template_gvs09en", this)
      .then(() => {
        showAlert("✅ Message sent successfully!", "bg-green-100 text-green-800 border border-green-300");
        form.reset();
      }, (error) => {
        console.error(error);
        showAlert("❌ Failed to send message. Please try again.", "bg-red-100 text-red-800 border border-red-300");
      });
  });

  function showAlert(message, styleClasses) {
    alertBox.textContent = message;
    alertBox.className = "mb-6 p-4 rounded text-center font-semibold " + styleClasses;
    alertBox.classList.remove("hidden");
    setTimeout(() => {
      alertBox.classList.add("hidden");
    }, 5000);
  }