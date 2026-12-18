export const CONTACT_ENDPOINT = "https://api.web3forms.com/submit";
export const CONTACT_ACCESS_KEY = "81f03815-9325-4cdf-a733-22824060ea69";

export async function submitContact({ name, topic, message }) {
  const response = await fetch(CONTACT_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: CONTACT_ACCESS_KEY,
      subject: `PayoutTidy ${topic || "note"}`,
      name: name || "PayoutTidy",
      message,
    }),
  });
  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }
  if (!response.ok || data.success === false) {
    throw new Error("contact failed");
  }
  return data;
}

const form = typeof document === "undefined" ? null : document.querySelector("#contact-form");
if (form) {
  const status = document.querySelector("#contact-status");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = form.querySelector("[name=message]").value.trim();
    if (!message) {
      status.textContent = "Write a message first.";
      return;
    }
    const button = form.querySelector("button");
    button.disabled = true;
    try {
      await submitContact({
        name: form.querySelector("[name=name]").value.trim(),
        topic: form.querySelector("[name=topic]").value,
        message,
      });
      form.reset();
      status.textContent = "Sent. Nothing else leaves this page.";
    } catch {
      status.textContent = "The note could not be sent. Check your connection and try again.";
    } finally {
      button.disabled = false;
    }
  });
}
