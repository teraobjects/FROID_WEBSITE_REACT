export const ENDPOINT = "https://api.web3forms.com/submit";
export const ACCESS_KEY = "002ab0c6-8577-43f7-b66f-cf354cb8d35e";

// Sends a form through Web3Forms. Resolves to true only when it was accepted.
export async function sendForm(body) {
  body.set("access_key", ACCESS_KEY);
  try {
    const res = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body });
    const data = await res.json();
    return Boolean(res.ok && data.success);
  } catch {
    return false;
  }
}
