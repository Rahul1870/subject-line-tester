// Uses PurgoMalum (no-auth) to check if text contains profanity.
// Returns: true | false | null (null if API unavailable)
export async function checkProfanity(text) {
  const url = `https://www.purgomalum.com/service/containsprofanity?text=${encodeURIComponent(text)}`;
  try {
    const res = await fetch(url, { method: "GET" });
    const body = await res.text();
    if (body.trim().toLowerCase() === "true") return true;
    if (body.trim().toLowerCase() === "false") return false;
    return null;
  } catch (e) {
    return null;
  }
}