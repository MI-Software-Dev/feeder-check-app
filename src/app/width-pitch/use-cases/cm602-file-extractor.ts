// useCases/parsers/parseCM602Program.ts
import { PartItem } from "../types";
import { failure, Result, success } from "@/client/types";
import Papa from "papaparse";



export function CM602FileExtractorUseCase(fileContent: string): Result<PartItem[]> {
  try {
    const lines = fileContent.trim().split("\n");

    const startIdx = lines.findIndex((line) => line.includes("[PartsLIB]"));
    const endIdx = lines.findLastIndex((line) => line.includes("[PartsData]"));

    if (startIdx === -1) return failure("Missing [PartsLIB] section");
    if (endIdx === -1) return failure("Missing [PartsData] section");
    if (startIdx >= endIdx) return failure("[PartsLIB] appears after [PartsData]");

    const section = lines.slice(startIdx + 1, endIdx).join("\n");
    if (!section.trim()) return failure("No data found between [PartsLIB] and [PartsData]");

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
      PartsName: string;
      ReelWidth: number;
      SendPitch: number;
      IDNUM: string;
    }[];

    if (casted.length === 0) return failure("No valid parts found");

    const parsed = casted.map((item) => ({
      _id: item.IDNUM,
      part: item.PartsName,
      width: item.ReelWidth,
      pitch: item.SendPitch,
    }));

    return success(parsed);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to parse CM602 program file";
    return failure(message);
  }
}