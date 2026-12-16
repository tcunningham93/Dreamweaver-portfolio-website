document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const topic = document.getElementById("inquiryTopic").value;
    const message = document.getElementById("senderMessage").value.trim();

    statusEl.className = "form-status";

    if (!name || !email || !message) {
      statusEl.textContent = "Please fill out your name, email address, and message.";
      statusEl.classList.add("is-error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      statusEl.textContent = "Please enter a valid email address.";
      statusEl.classList.add("is-error");
      return;
    }

    const actionUrl = (form.getAttribute("action") || "").trim();

    // If no external form endpoint is set yet, open a pre-filled email draft
    if (!actionUrl || actionUrl === "#") {
      const subject = encodeURIComponent(topic + " - from " + name);
      const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\nTopic: " + topic + "\n\n" + message
      );
      window.location.href = "mailto:tcunningham1122@gmail.com?subject=" + subject + "&body=" + body;
      statusEl.textContent = "Opening your email client with your message ready to send.";
      statusEl.classList.add("is-ready");
      return;
    }

    fetch(actionUrl, {
      method: form.method || "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then((response) => {
        if (response.ok) {
          form.reset();
          statusEl.textContent = "Thanks for reaching out! Your message has been sent.";
          statusEl.classList.add("is-ready");
        } else {
          statusEl.textContent = "Something went wrong sending your message. Please email tcunningham1122@gmail.com directly.";
          statusEl.classList.add("is-error");
        }
      })
      .catch(() => {
        statusEl.textContent = "Network error sending message. Please email tcunningham1122@gmail.com directly.";
        statusEl.classList.add("is-error");
      });
  });
});// JavaScript Document