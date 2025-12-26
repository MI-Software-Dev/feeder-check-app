
import Papa from "papaparse";
import { PartItem } from "../types";
import { failure, Result, success } from "@/client/types";

/**
 * Parses CM602 format file content into MounterPartItem[].
 * Expects lines starting with "part", followed by structured data.
 */
export function CM602PartLibraryExtractorUseCase(
  fileContent: string
): Result<PartItem[]> {
  try {
    if (!fileContent || fileContent.trim() === "") {
      return failure("File content is empty");
    }

    // Extract lines starting with "part" (case-insensitive)
    const csvContent = fileContent
      .trim()
      .split("\n")
      .filter((row) => row.toLowerCase().startsWith("part"))
      .join("\n");

    if (!csvContent.trim()) {
      return failure("No valid 'part' lines found in CM602 file");
    }

    const results = Papa.parse(csvContent, {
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
      return failure("No data parsed from CM602 file");
    }

    const casted = results.data as unknown as {
      PartsName: string;
      ReelWidth: number;
      SendPitch: number;
      IndexNo: string;
    }[];

    const parsed: PartItem[] = casted.map((item) => ({
      _id: item.IndexNo,
      part: item.PartsName,
      width: item.ReelWidth,
      pitch: item.SendPitch,
    }));

    return success(
      parsed.sort((a, b) => String(a.part).localeCompare(String(b.part)))
    );
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Unknown error occurred during CM602 parsing";
    return failure(message);
  }
}
