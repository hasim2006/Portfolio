import assert from "node:assert/strict";
import { describe, it } from "node:test";
import handler, { validateChatPayload } from "../api/chat.js";
import { config } from "../src/config";

describe("Portfolio Chat API & Config Integrity", () => {
  it("validates chat message structure and rejects empty or malformed payloads", async () => {
    assert.equal(validateChatPayload(null).ok, false);
    assert.equal(validateChatPayload({ messages: [] }).ok, false);
    assert.equal(validateChatPayload({ messages: [{ role: "admin", content: "hi" }] }).ok, false);
    assert.equal(
      validateChatPayload({ messages: [{ role: "user", content: "Tell me about PhantomGrid" }] }).ok,
      true
    );

    const mockRes = () => {
      const out = { statusCode: 200, body: null as unknown };
      return {
        out,
        status(code: number) {
          out.statusCode = code;
          return this;
        },
        json(payload: unknown) {
          out.body = payload;
          return this;
        },
      };
    };

    const methodRes = mockRes();
    await handler({ method: "GET", headers: {} }, methodRes);
    assert.equal(methodRes.out.statusCode, 405);

    const badRes = mockRes();
    await handler({ method: "POST", headers: {}, body: { messages: [] } }, badRes);
    assert.equal(badRes.out.statusCode, 400);

    const prevKey = process.env.GROQ_API_KEY;
    delete process.env.GROQ_API_KEY;
    const okRes = mockRes();
    await handler(
      { method: "POST", headers: {}, body: { messages: [{ role: "user", content: "Hi" }] } },
      okRes
    );
    assert.equal(okRes.out.statusCode, 200);
    process.env.GROQ_API_KEY = prevKey;
  });

  it("exposes synced GitHub projects and Bengaluru location without stale template handles", () => {
    assert.equal(config.social.location, "Bengaluru, India");
    assert.equal(config.contact.twitter, "");
    const titles = config.projects.map((p) => p.title);
    assert.ok(titles.some((t) => t.includes("PhantomGrid")));
    assert.ok(titles.some((t) => t.includes("Threatora")));
  });
});
