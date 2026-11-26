export function parseRunParams(search, hash) {
  const query = new URLSearchParams(search);
  const fragment = new URLSearchParams(hash.replace(/^#/, ""));
  const get = key => fragment.has(key) ? fragment.get(key) : query.get(key);

  if (!fragment.has("run") && !query.has("run")) return null;
  if (get("run") !== "chat") throw new Error(`Unknown run=${get("run")}.`);

  const prompt = get("prompt");
  if (!prompt) throw new Error("run=chat requires prompt.");

  const temperatureValue = get("temperature");
  let temperature = 0.7;
  if (temperatureValue !== null) {
    temperature = Number(temperatureValue);
    if (!Number.isFinite(temperature) || temperature < 0 || temperature > 2) {
      throw new Error("temperature must be a number from 0 to 2.");
    }
  }

  return {
    run: "chat",
    prompt,
    model: get("model"),
    temperature,
  };
}

export function makeTextArtifact(text, name) {
  const bytes = new TextEncoder().encode(text);
  const artifact = { mime: "text/plain", name, size: bytes.byteLength };
  let dataUrl;
  Object.defineProperty(artifact, "dataUrl", {
    enumerable: true,
    get() {
      if (!dataUrl) {
        dataUrl = `data:text/plain;base64,${btoa(String.fromCharCode(...bytes))}`;
      }
      return dataUrl;
    },
  });
  return artifact;
}
