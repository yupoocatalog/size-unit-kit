/**
 * size-unit-kit — Zero-dependency sizing & measurement helpers
 * License: MIT
 */

export const FOOTWEAR_CHART = Object.freeze([
  { eu: 36, uk: 3.5, usMen: 4.0, usWomen: 5.5, cm: 22.5 },
  { eu: 37, uk: 4.0, usMen: 4.5, usWomen: 6.0, cm: 23.0 },
  { eu: 38, uk: 5.0, usMen: 5.5, usWomen: 7.0, cm: 24.0 },
  { eu: 39, uk: 5.5, usMen: 6.5, usWomen: 8.0, cm: 24.5 },
  { eu: 40, uk: 6.0, usMen: 7.0, usWomen: 8.5, cm: 25.0 },
  { eu: 41, uk: 7.0, usMen: 8.0, usWomen: 9.5, cm: 26.0 },
  { eu: 42, uk: 7.5, usMen: 8.5, usWomen: 10.0, cm: 26.5 },
  { eu: 43, uk: 8.5, usMen: 9.5, usWomen: 11.0, cm: 27.5 },
  { eu: 44, uk: 9.0, usMen: 10.0, usWomen: 11.5, cm: 28.0 },
  { eu: 45, uk: 10.0, usMen: 11.0, usWomen: 12.5, cm: 29.0 },
  { eu: 46, uk: 11.0, usMen: 12.0, usWomen: 13.5, cm: 30.0 },
  { eu: 47, uk: 11.5, usMen: 12.5, usWomen: 14.0, cm: 30.5 },
]);

export const SOLEPLATES = Object.freeze({
  FG: {
    code: "FG",
    name: "Firm Ground",
    surface: "Short, dry to slightly damp natural grass",
    studType: "Molded conical or bladed TPU/nylon studs",
  },
  AG: {
    code: "AG",
    name: "Artificial Ground",
    surface: "3G and 4G synthetic artificial grass turf",
    studType: "Higher count of shorter conical or hollow studs",
  },
  TF: {
    code: "TF",
    name: "Turf",
    surface: "Short astro-turf, carpet turf, and hard artificial cages",
    studType: "Dense short rubber nubs across rubber outsole",
  },
  IC: {
    code: "IC",
    name: "Indoor Court",
    surface: "Polished indoor wood/synthetic futsal courts and flat concrete",
    studType: "Flat non-marking rubber or gum outsole",
  },
  SG: {
    code: "SG",
    name: "Soft Ground",
    surface: "Wet, muddy, or heavily watered natural grass",
    studType: "Detachable metal-tipped studs (often mixed with molded)",
  },
  MG: {
    code: "MG",
    name: "Multi-Ground",
    surface: "Mixed natural firm grass and modern artificial turf",
    studType: "Balanced short conical stud layout",
  },
});

export const DEVICE_PROFILES_CM = Object.freeze({
  "smartphone-6.9": { width: 16.3, height: 7.8, depth: 0.9 },
  "tablet-11": { width: 25.0, height: 17.8, depth: 0.7 },
  "laptop-13": { width: 30.5, height: 21.5, depth: 1.5 },
  "laptop-14": { width: 31.3, height: 22.1, depth: 1.6 },
  "laptop-16": { width: 35.6, height: 24.8, depth: 1.7 },
});

const VALID_SYSTEMS = new Set(["eu", "uk", "usMen", "usWomen", "cm"]);

/**
 * Convert a footwear size from one system to the closest standardized row.
 * @param {"eu"|"uk"|"usMen"|"usWomen"|"cm"} system
 * @param {number} value
 */
export function convertFootwearSize(system, value) {
  if (!VALID_SYSTEMS.has(system)) {
    throw new RangeError(`Unsupported sizing system: ${system}`);
  }
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    throw new RangeError("Size value must be a positive finite number");
  }

  let best = FOOTWEAR_CHART[0];
  let bestDelta = Math.abs(best[system] - value);
  for (const row of FOOTWEAR_CHART) {
    const delta = Math.abs(row[system] - value);
    if (delta < bestDelta) {
      best = row;
      bestDelta = delta;
    }
  }
  return {
    ...best,
    exactMatch: bestDelta === 0,
    delta: Number(bestDelta.toFixed(2)),
  };
}

/**
 * Recommend a footwear size from standing foot length in cm plus optional toe allowance.
 * @param {number} footLengthCm
 * @param {{ allowanceCm?: number }} [options]
 */
export function recommendFootwearFromCm(footLengthCm, options = {}) {
  const allowanceCm = options.allowanceCm ?? 0.5;
  if (!Number.isFinite(footLengthCm) || footLengthCm < 18 || footLengthCm > 35) {
    throw new RangeError("footLengthCm must be between 18 and 35 cm");
  }
  if (!Number.isFinite(allowanceCm) || allowanceCm < 0 || allowanceCm > 2.5) {
    throw new RangeError("allowanceCm must be between 0 and 2.5 cm");
  }
  const targetCm = Number((footLengthCm + allowanceCm).toFixed(2));
  const match =
    FOOTWEAR_CHART.find((row) => row.cm >= targetCm) ??
    FOOTWEAR_CHART[FOOTWEAR_CHART.length - 1];
  return {
    inputFootCm: footLengthCm,
    allowanceCm,
    targetCm,
    recommended: { ...match },
  };
}

/**
 * Convert between flat-lay garment width and full circumference, in cm and inches.
 * @param {number} value
 * @param {{ mode?: "flat"|"circumference", unit?: "cm"|"in" }} [options]
 */
export function convertGarmentChest(value, options = {}) {
  const mode = options.mode ?? "flat";
  const unit = options.unit ?? "cm";
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    throw new RangeError("Measurement must be a positive finite number");
  }
  if (mode !== "flat" && mode !== "circumference") {
    throw new RangeError(`Unsupported mode: ${mode}`);
  }
  if (unit !== "cm" && unit !== "in") {
    throw new RangeError(`Unsupported unit: ${unit}`);
  }

  const cmVal = unit === "in" ? value * 2.54 : value;
  const flatCm = mode === "flat" ? cmVal : cmVal / 2;
  const circumferenceCm = flatCm * 2;
  return {
    flatCm: Number(flatCm.toFixed(1)),
    circumferenceCm: Number(circumferenceCm.toFixed(1)),
    flatIn: Number((flatCm / 2.54).toFixed(2)),
    circumferenceIn: Number((circumferenceCm / 2.54).toFixed(2)),
  };
}

/**
 * Look up a football boot soleplate specification by code (case-insensitive).
 * @param {string} code
 */
export function describeSoleplate(code) {
  const normalized = String(code ?? "").trim().toUpperCase();
  const alias = normalized === "IN" ? "IC" : normalized;
  return SOLEPLATES[alias] ?? null;
}

/**
 * Check whether a standard device fits inside a bag's interior dimensions with clearance.
 * @param {{ width: number, height: number, depth: number }} bagInteriorCm
 * @param {keyof typeof DEVICE_PROFILES_CM | { width: number, height: number, depth: number }} device
 * @param {number} [clearanceCm=1.5]
 */
export function checkBagDeviceFit(bagInteriorCm, device, clearanceCm = 1.5) {
  const profile = typeof device === "string" ? DEVICE_PROFILES_CM[device] : device;
  if (!profile) {
    throw new RangeError(`Unknown device profile: ${device}`);
  }
  const bagAxes = [bagInteriorCm.width, bagInteriorCm.height, bagInteriorCm.depth];
  const devAxes = [profile.width, profile.height, profile.depth];
  if ([...bagAxes, ...devAxes].some((n) => !Number.isFinite(n) || n <= 0)) {
    throw new RangeError("All dimensions must be positive finite numbers");
  }

  const sortedBag = [...bagAxes].sort((a, b) => b - a);
  const sortedDev = [...devAxes].sort((a, b) => b - a);
  const marginsCm = sortedBag.map((b, i) => Number((b - sortedDev[i]).toFixed(2)));
  const fits = marginsCm[0] >= clearanceCm && marginsCm[1] >= clearanceCm && marginsCm[2] >= 0.5;
  const approxLiters = Number(((bagAxes[0] * bagAxes[1] * bagAxes[2]) / 1000).toFixed(2));

  return { fits, marginsCm, approxLiters };
}
