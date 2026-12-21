import test from "node:test";
import assert from "node:assert/strict";
import { normalizeContact, isValidContact, isConfigured, sendContact } from "../src/lib/contact.js";

const example = { name: " Test Visitor ", email: "test@example.com", subject: "Portfolio", message: "Local test only." };
test("validates and trims fields; rejects malformed input", () => {
  assert.equal(normalizeContact(example).name, "Test Visitor");
  assert.equal(isValidContact(normalizeContact(example)), true);
  for (const wrong of [{name:" "}, {email:"bad@"}, {subject:"x"}, {message:" "} , {message:"x".repeat(3001)}]) {
    assert.equal(isValidContact(normalizeContact({...example,...wrong})), false);
  }
});
test("requires a real-shaped form ID and prevents outbound requests without configuration", async () => {
  assert.equal(isConfigured(""), false);
  assert.equal(isConfigured("https://evil.test"), false);
  assert.equal(await sendContact("", example, () => assert.fail("Called fetch")), "unconfigured");
  assert.equal(await sendContact("localtest", {...example, email:"bad"}, () => assert.fail("Called fetch")), "invalid");
});
test("provider-confirmed success submits explicitly named fields only", async () => {
  let called = 0;
  const result = await sendContact("localtest", {...example, extra:"ignore"}, async (url, request) => {
    called++;
    assert.equal(url, "https://formspree.io/f/localtest");
    assert.equal(request.method, "POST");
    assert.deepEqual(JSON.parse(request.body), {...normalizeContact(example), _gotcha:""});
    return {ok:true, status:200, json:async()=>({ok:true})};
  });
  assert.equal(result, "accepted");
  assert.equal(called, 1);
});
test("does not report false success on rejected or rate-limited requests", async () => {
  assert.equal(await sendContact("localtest", example, async()=>({status:429,ok:false})), "rate-limited");
  assert.equal(await sendContact("localtest", example, async()=>({status:400,ok:false})), "rejected");
  assert.equal(await sendContact("localtest", example, async()=>({status:200,ok:true,json:async()=>({ok:false})})), "rejected");
  assert.equal(await sendContact("localtest", example, async()=>{throw new Error("offline")}), "unconfirmed");
});
