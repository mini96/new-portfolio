const form = document.getElementById("contact-form");
const status = document.getElementById("contact-status");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  status.textContent = "Sending your message.";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`Contact endpoint answered ${response.status}`);
    form.reset();
    status.textContent = "Message sent. I’ll get back to you soon.";
  } catch (error) {
    console.warn(error);
    status.textContent = `That didn’t send. Please try again, or write to ${form.dataset.address}.`;
  } finally {
    button.disabled = false;
  }
});
