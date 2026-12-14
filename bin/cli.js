#!/usr/bin/env node
import {
  checkBagDeviceFit,
  convertFootwearSize,
  convertGarmentChest,
  describeSoleplate,
  recommendFootwearFromCm,
} from "../src/index.js";

const [command, ...args] = process.argv.slice(2);

function usage() {
  console.log(`size-unit-kit CLI

Commands:
  shoe <system> <value>              Convert footwear size (eu|uk|usMen|usWomen|cm)
  foot <cm> [allowanceCm]            Recommend footwear size from standing foot cm
  chest <value> [flat|circumference] [cm|in]
                                     Convert flat-lay chest width & circumference
  soleplate <code>                   Describe football outsole code (FG|AG|TF|IC|SG|MG)
  bag <W> <H> <D> <device>           Check bag interior cm vs device (tablet-11, laptop-14, ...)`);
}

try {
  if (command === "shoe" && args.length >= 2) {
    console.log(JSON.stringify(convertFootwearSize(args[0], Number(args[1])), null, 2));
  } else if (command === "foot" && args.length >= 1) {
    const allowance = args[1] !== undefined ? Number(args[1]) : undefined;
    console.log(JSON.stringify(recommendFootwearFromCm(Number(args[0]), { allowanceCm: allowance }), null, 2));
  } else if (command === "chest" && args.length >= 1) {
    console.log(
      JSON.stringify(
        convertGarmentChest(Number(args[0]), { mode: args[1] || "flat", unit: args[2] || "cm" }),
        null,
        2,
      ),
    );
  } else if (command === "soleplate" && args.length >= 1) {
    const info = describeSoleplate(args[0]);
    if (!info) {
      console.error(`Unknown soleplate code: ${args[0]}`);
      process.exit(1);
    }
    console.log(JSON.stringify(info, null, 2));
  } else if (command === "bag" && args.length >= 4) {
    const bag = { width: Number(args[0]), height: Number(args[1]), depth: Number(args[2]) };
    console.log(JSON.stringify(checkBagDeviceFit(bag, args[3]), null, 2));
  } else {
    usage();
    process.exit(command ? 1 : 0);
  }
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
