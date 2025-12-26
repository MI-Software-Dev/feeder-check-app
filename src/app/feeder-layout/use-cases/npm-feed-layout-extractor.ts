
import Papa from "papaparse";
import { failure,success } from "@/client/types";
import { FeedLayoutItem } from "../types";

const extractPartsData = (content: string) => {
  const lines = content.trim().split("\n");

  const startIdx = lines.findIndex((line) => line.includes("[PartsData]"));
  const endIdx = lines.findLastIndex((line) => line.includes("[PartsGroup]"));

  if (startIdx === -1) return failure("Missing [PartsData] section");
  if (endIdx === -1) return failure("Missing [PartsGroup] section");
  if (startIdx >= endIdx)
    return failure("[PartsData] appears after [PartsGroup]");

  const section = lines.slice(startIdx + 1, endIdx).join("\n");
  if (!section.trim())
    return failure("No data found between [PartsData] and [PartsGroup]");

  // Convert space-delimited to CSV
  const csvContent = section
    .split("\n")
    .map((line) => line.trim().split(/\s+/).join(","))
    .join("\n");

  const results = Papa.parse(csvContent, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: true,
  });

  if (results.errors.length > 0) {
    return failure(
      `CSV parse error: ${results.errors.map((e) => e.message).join(", ")}`
    );
  }

  const casted = results.data as unknown as {
    NAME: string;
    IDNUM: number;
  }[];

  if (casted.length === 0) return failure("No valid parts found");

  const parsed = casted.map((item) => ({
    _id: item.IDNUM,
    name: item.NAME,
  }));
  return success(parsed);
};

const extractFixedFeeder = (content: string) => {
  const lines = content.trim().split("\n");

  const startIdx = lines.findIndex((line) => line.includes("[FixedFeeder]"));
  const endIdx = lines.findLastIndex((line) => line.includes("[FixedNozzle]"));

  if (startIdx === -1) return failure("Missing [FixedFeeder] section");
  if (endIdx === -1) return failure("Missing [FixedNozzle] section");
  if (startIdx >= endIdx)
    return failure("[FixedFeeder] appears after [FixedNozzle]");

  const section = lines.slice(startIdx + 1, endIdx).join("\n");
  if (!section.trim())
    return failure("No data found between [FixedFeeder] and [FixedNozzle]");

  // Convert space-delimited to CSV
  const csvContent = section
    .split("\n")
    .map((line) => line.trim().split(/\s+/).join(","))
    .join("\n");

  const results = Papa.parse(csvContent, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: true,
  });

  if (results.errors.length > 0) {
    return failure(
      `CSV parse error: ${results.errors.map((e) => e.message).join(", ")}`
    );
  }

  const casted = results.data as unknown as {
    PU: number;
    PartsA: number;
    PartsB: number;
    IDNUM: number;
  }[];

  if (casted.length === 0) return failure("No valid parts found");

  const parsed = casted.map((item) => ({
    _id: item.IDNUM,
    feedAddress: item.PU,
    partIdA: item.PartsA,
    partIdB: item.PartsB,
  }));

  return success(parsed);
};

export const NPMFeedLayoutExtractorUseCase = (content: string) => {
  const partsData = extractPartsData(content);
  const fixedFeeder = extractFixedFeeder(content);
  const data: FeedLayoutItem[] = [];
  if (!partsData.success) {
    return partsData;
  } else if (!fixedFeeder.success) {
    return fixedFeeder;
  }
  fixedFeeder.data.forEach((item) => {
    const machineType = "NPM";
    const machineSide = ["F", "R"];
    const feedNumber = parseInt(item.feedAddress.toString()[0]);
    const feedTypeNumber = item.feedAddress.toString()[1];
    const feedAddress = parseInt(item.feedAddress.toString().substring(2));
    const machineSeq = Math.ceil(feedNumber / 2);

    const partA = partsData.data.find((part) => part._id === item.partIdA);
    const partB = partsData.data.find((part) => part._id === item.partIdB);

    if (partA) {
      const a = {
        feeder: feedAddress,
        machine: `${machineType}-${
          feedTypeNumber === "1" ? "" : machineSide[(feedNumber+1) % 2]
        }${feedTypeNumber === "1" ? "T" : "L"}${machineSeq}`,
        part: partA.name.toString(),
      };
      if (!data.find((_a) => _a.machine === a.machine && _a.part === a.part)) {
        data.push(a);
      }
    }
    if (partB) {
      const b = {
        feeder: feedAddress,
        machine: `${machineType}-${
          feedTypeNumber === "1" ? "" : machineSide[(feedNumber+1) % 2]
        }${feedTypeNumber === "1" ? "T" : "R"}${machineSeq}`,
        part: partB.name.toString(),
      };
      if (!data.find((_b) => _b.machine === b.machine && _b.part === b.part)) {
        data.push(b);
      }
    }
  });
  return success(data);
};
