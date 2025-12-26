// useCases/parsePartLibrary/cm602Parser.ts

import Papa from "papaparse";
import { PartItem } from "../types";
import { failure, Result, success } from "@/client/types";

export function NPMPartLibraryExtractorUseCase(
  fileContent: string
): Result<PartItem[]> {
  try {
    if (!fileContent || fileContent.trim() === "") {
      return failure("File content is empty");
    }

    const lines = fileContent.split(/\r?\n/);
    const csvLines: string[] = [];
    let isInSection = false;

    // Step 1: Extract lines between [NPM] and [CM/DT]
    for (const line of lines) {
      const trimmed = line.trim();

      if (trimmed.startsWith("[NPM]")) {
        isInSection = true;
        continue;
      }

      if (trimmed.startsWith("[CM/DT]")) {
        break;
      }

      if (isInSection && line.trim() !== "" && !line.trim().startsWith(",")) {
        csvLines.push(line);
      }
    }

    if (csvLines.length === 0) {
      return failure("No part data found between [NPM] and [CM/DT]");
    }

    const csvContent = csvLines.join("\n");

    const results = Papa.parse<{
      "Part Name": string | number;
      "Tape Pitch": number;
      "Tape Width": number;
    }>(csvContent, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
    });

    if (results.errors.length > 0) {
      return failure(
        `CSV parsing errors: ${results.errors.map((e) => e.message).join(", ")}`
      );
    }

    if (results.data.length === 0) {
      return failure("No data parsed from NPM file");
    }

    const parsed: PartItem[] = results.data.map((item, index) => ({
      _id: index.toString(),
      part: item["Part Name"].toString(),
      pitch: item["Tape Pitch"] ?? 0,
      width: item["Tape Width"] ?? 0,
    }));

    return success(
      parsed.sort((a, b) => String(a.part).localeCompare(String(b.part)))
    );
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Unknown error occurred during NPM parsing";
    return failure(message);
  }
}
