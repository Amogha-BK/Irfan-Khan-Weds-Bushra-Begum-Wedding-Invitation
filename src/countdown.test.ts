import assert from "node:assert/strict";
import test from "node:test";
import { getCountdownParts } from "./countdown.ts";
import { invitationConfig } from "./invitationConfig.ts";

const nikah = invitationConfig.celebrations.find(event => event.id === "nikah")!;
const ceremony = invitationConfig.celebrations.find(event => event.id === "reception")!;
const target = Date.parse(invitationConfig.countdownTarget);

test("the Berhampur Nikah starts at 10 a.m. IST on 20 December 2026", () => {
  assert.equal(nikah.start, "2026-12-20T10:00:00+05:30");
});

test("the Dawat-e-Walima starts at 9 p.m. IST on 22 December 2026", () => {
  assert.equal(ceremony.start, "2026-12-22T21:00:00+05:30");
});

test("countdown targets the start of the Nikah", () => {
  assert.equal(target, Date.parse(nikah.start));
});

test("counts down to the Nikah in IST", () => {
  assert.deepEqual(getCountdownParts(target, Date.parse("2026-12-13T14:26:50+05:30")), {
    days: 6, hours: 19, minutes: 33, seconds: 10, complete: false,
  });
});

test("equivalent international clock readings give the same countdown", () => {
  const ist = Date.parse("2026-12-19T10:00:00+05:30");
  const utc = Date.parse("2026-12-19T04:30:00Z");
  const newYork = Date.parse("2026-12-18T23:30:00-05:00");
  const expected = { days: 1, hours: 0, minutes: 0, seconds: 0, complete: false };
  for (const now of [ist, utc, newYork]) assert.deepEqual(getCountdownParts(target, now), expected);
});

test("does not finish a fraction of a second before the Nikah", () => {
  assert.deepEqual(getCountdownParts(target, target - 1), {
    days: 0, hours: 0, minutes: 0, seconds: 1, complete: false,
  });
});

test("finishes on the wedding date and never shows negative values", () => {
  for (const now of [target, target + 86400000]) {
    assert.deepEqual(getCountdownParts(target, now), {
      days: 0, hours: 0, minutes: 0, seconds: 0, complete: true,
    });
  }
});

test("updates days, hours, minutes and seconds as the current time advances", () => {
  assert.deepEqual(getCountdownParts(target, target - 86401000), {
    days: 1, hours: 0, minutes: 0, seconds: 1, complete: false,
  });
  assert.deepEqual(getCountdownParts(target, target - 86400000), {
    days: 1, hours: 0, minutes: 0, seconds: 0, complete: false,
  });
  assert.deepEqual(getCountdownParts(target, target - 86399000), {
    days: 0, hours: 23, minutes: 59, seconds: 59, complete: false,
  });
});
