import test from "node:test";
import assert from "node:assert/strict";

test("chat URL parser accepts prompt and validates temperature", async () => {
  const { parseRunParams } = await import(`../docs/webcli.js?test=${Date.now()}`);
  assert.equal(parseRunParams("", ""), null);
  assert.deepEqual(
    parseRunParams("", "#&run=chat&prompt=Hello&model=Tiny&temperature=0.2"),
    { run: "chat", prompt: "Hello", model: "Tiny", temperature: 0.2 },
  );
  assert.throws(
    () => parseRunParams("", "#&run=chat&prompt=Hello&temperature=3"),
    /temperature/,
  );
  assert.throws(
    () => parseRunParams("", "#&run=other&prompt=Hello"),
    /Unknown run/,
  );
});

test("text artifact exposes a base64 data URL", async () => {
  const { makeTextArtifact } = await import(`../docs/webcli.js?test=${Date.now()}`);
  const artifact = makeTextArtifact("hello", "response.txt");
  assert.equal(artifact.mime, "text/plain");
  assert.equal(artifact.name, "response.txt");
  assert.equal(artifact.size, 5);
  assert.match(artifact.dataUrl, /^data:text\/plain;base64,/);
});
