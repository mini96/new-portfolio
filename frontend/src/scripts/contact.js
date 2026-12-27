const form = document.getElementById("contact-form");
const status = document.getElementById("contact-status");

function openMail(fields) {
  const { address } = form.dataset;
  if (!address) {
    status.textContent = "That didn’t send. Please try again in a minute, or message me on LinkedIn.";
    return;
  }
  const subject = encodeURIComponent(`Portfolio enquiry from ${fields.name}`);
  const body = encodeURIComponent(`${fields.message}\n\n${fields.name} (${fields.email})`);
  location.href = `mailto:${address}?subject=${subject}&body=${body}`;
  status.textContent = `Your email app should open with the message ready to send. If it doesn’t, write to ${address}.`;
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const fields = Object.fromEntries(new FormData(form));
  if (!form.dataset.backend) return openMail(fields);

  const button = form.querySelector("button");
  button.disabled = true;
  status.textContent = "Sending your message.";
  try {
    const response = await fetch(`${form.dataset.backend}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
      signal: AbortSignal.timeout(35000),
    });
    if (!response.ok) throw new Error(`Contact endpoint answered ${response.status}`);
    form.reset();
    status.textContent = "Message sent. I’ll get back to you soon.";
  } catch (error) {
    console.warn(error);
    openMail(fields);
  } finally {
    button.disabled = false;
  }
});
