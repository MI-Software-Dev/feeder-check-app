// useCases/parsers/parseNPMProgram.ts

import Papa from "papaparse";
import { PartItem } from "../types";
import { failure, Result,success } from "@/client/types/result";

export function NPMFileExtractorUseCase(
  fileContent: string
): Result<PartItem[]> {
  try {
    if (!fileContent.trim()) {
      return failure("NPM program file is empty");
    }

    const lines = fileContent.trim().split("\n");

    // Find sections
    const partsDataStart = lines.findIndex((line) =>
      line.includes("[PartsData]")
    );
    const partsGroupStart = lines.findIndex((line) =>
      line.includes("[PartsGroup]")
    );

    if (partsDataStart === -1) return failure("Missing [PartsData] section");
    if (partsGroupStart === -1) return failure("Missing [PartsGroup] section");
    if (partsDataStart >= partsGroupStart)
      return failure(
        "[PartsData] must come before [PartsGroup] and contain valid data"
      );

    const feederDataStart = lines.findIndex((line) =>
      line.includes("[FeederData]")
    );
    const feederMaxDataStart = lines.findIndex((line) =>
      line.includes("[FeederMaxData]")
    );

    if (feederDataStart === -1) return failure("Missing [FeederData] section");
    if (feederMaxDataStart === -1)
      return failure("Missing [FeederMaxData] section");
    if (feederDataStart >= feederMaxDataStart)
      return failure(
        "[FeederData] must come before [FeederMaxData] and contain valid data"
      );

    // Extract and parse [PartsData]
    const partDataBlock = lines
      .slice(partsDataStart + 1, partsGroupStart)
      .map((row) => row.trim().split(/\s+/).join(","))
      .join("\n");

    const parsedDataBlock = Papa.parse<{
      IDNUM: number;
      NAME: string;
      FA: number;
    }>(partDataBlock, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
    }).data;

    // Extract and parse [FeederData]
    const partFeederBlock = lines
      .slice(feederDataStart + 1, feederMaxDataStart)
      .map((row) => row.trim().split(/\s+/).join(","))
      .join("\n");

    const parsedFeederBlock = Papa.parse<{
      IDNUM: number;
      FeedLen: number;
      Width: number;
    }>(partFeederBlock, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
    }).data;

    // Map feeder data by IDNUM
    const feederMap = new Map<number, { Width: number; FeedLen: number }>();
    for (const item of parsedFeederBlock) {
      if (item.IDNUM && !isNaN(item.IDNUM)) {
        feederMap.set(item.IDNUM, {
          Width: item.Width || 0,
          FeedLen: item.FeedLen || 0,
        });
      }
    }

    // Combine: part name + dimensions
    const parsed: PartItem[] = [];

    for (const part of parsedDataBlock) {
      const id = part.FA;
      if (!id || isNaN(id)) continue;

      const feederInfo = feederMap.get(id);
      if (!feederInfo) {
        // 🔴 Don't skip silently — or do? Depends on policy.
        // For now: skip (part exists but no feeder → invalid)
        continue;
      }

      parsed.push({
        _id: id.toString(),
        part: part.NAME.toString()?.trim() || "Unknown",
        width: feederInfo.Width,
        pitch: feederInfo.FeedLen,
      });
    }

    if (parsed.length === 0) {
      return failure("No valid parts found in NPM file");
    }

    return success(parsed);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to parse NPM program file";
    return failure(message);
  }
}
