import { initBotId } from "botid/client/core";

const form = document.getElementById("contact-form");
const status = document.getElementById("contact-status");

// Adds an invisible proof to each message that a real browser sent it. See api/contact.js.
if (form) initBotId({ protect: [{ path: "/api/contact", method: "POST" }] });

// The bot check runs before the request does, so the time limit has to cover both.
function withTimeout(promise, ms) {
  const limit = new Promise((_, reject) => setTimeout(() => reject(new Error("Timed out")), ms));
  return Promise.race([promise, limit]);
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  status.textContent = "Sending your message.";
  try {
    const response = await withTimeout(
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      }),
      20000,
    );
    if (response.status === 429) {
      status.textContent = "That’s a few messages in a row. Please wait ten minutes, then try again.";
      return;
    }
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
