import test from "node:test";
import assert from "node:assert";
import { findReply } from "../data/assistant.ts";

test("answers by whole words", () => {
  assert.match(findReply("What projects have you built?"), /top project/);
  assert.match(findReply("Are you hiring or open to an internship?"), /open to both/);
  assert.match(findReply("Tell me about your certifications"), /certifications/i);
  assert.match(findReply("hi"), /Hey there/);
  assert.match(findReply("what is this"), /canned answer/);
});
