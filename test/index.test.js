import assert from "node:assert/strict";
import test from "node:test";

import {
  checkBagDeviceFit,
  convertFootwearSize,
  convertGarmentChest,
  describeSoleplate,
  recommendFootwearFromCm,
} from "../src/index.js";

test("convertFootwearSize converts exact EU 42 across all systems", () => {
  const res = convertFootwearSize("eu", 42);
  assert.equal(res.eu, 42);
  assert.equal(res.uk, 7.5);
  assert.equal(res.usMen, 8.5);
  assert.equal(res.usWomen, 10);
  assert.equal(res.cm, 26.5);
  assert.equal(res.exactMatch, true);
  assert.equal(res.delta, 0);
});

test("convertFootwearSize handles nearest match and rejects invalid inputs", () => {
  const near = convertFootwearSize("cm", 27.3);
  assert.equal(near.eu, 43);
  assert.equal(near.exactMatch, false);
  assert.throws(() => convertFootwearSize("jp", 27), RangeError);
  assert.throws(() => convertFootwearSize("eu", -1), RangeError);
});

test("recommendFootwearFromCm applies toe allowance correctly", () => {
  const res = recommendFootwearFromCm(26.0, { allowanceCm: 0.5 });
  assert.equal(res.targetCm, 26.5);
  assert.equal(res.recommended.eu, 42);

  const snug = recommendFootwearFromCm(26.0, { allowanceCm: 0 });
  assert.equal(snug.recommended.eu, 41);
});

test("convertGarmentChest converts flat-lay cm and circumference inches", () => {
  const flat = convertGarmentChest(58, { mode: "flat", unit: "cm" });
  assert.equal(flat.flatCm, 58);
  assert.equal(flat.circumferenceCm, 116);
  assert.equal(flat.flatIn, 22.83);

  const circ = convertGarmentChest(44, { mode: "circumference", unit: "in" });
  assert.equal(circ.circumferenceIn, 44);
  assert.equal(circ.flatCm, 55.9);
});

test("describeSoleplate normalizes codes and IN alias", () => {
  assert.equal(describeSoleplate("ag")?.name, "Artificial Ground");
  assert.equal(describeSoleplate("in")?.code, "IC");
  assert.equal(describeSoleplate("UNKNOWN"), null);
});

test("checkBagDeviceFit validates device clearance and volume", () => {
  const fits = checkBagDeviceFit({ width: 34, height: 25, depth: 10 }, "laptop-14");
  assert.equal(fits.fits, true);
  assert.equal(fits.approxLiters, 8.5);

  const tooSmall = checkBagDeviceFit({ width: 28, height: 20, depth: 8 }, "laptop-14");
  assert.equal(tooSmall.fits, false);
});
