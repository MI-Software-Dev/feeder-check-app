
import { failure,success } from "@/client/types";
import Papa from "papaparse";
import { FeedLayoutItem } from "../types";


const extractPartsData = (content: string) => {
  const lines = content.trim().split("\n");

  const startIdx = lines.findIndex((line) => line.includes("[PartsLIB]"));
  const endIdx = lines.findLastIndex((line) => line.includes("[PartsData]"));

  if (startIdx === -1) return failure("Missing [PartsLIB] section");
  if (endIdx === -1) return failure("Missing [PartsData] section");
  if (startIdx >= endIdx)
    return failure("[PartsLIB] appears after [PartsData]");

  const section = lines.slice(startIdx + 1, endIdx).join("\n");
  if (!section.trim())
    return failure("No data found between [PartsLIB] and [PartsData]");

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
    IDNUM: number;
  }[];

  if (casted.length === 0) return failure("No valid parts found");

  const parsed = casted.map((item) => ({
    _id: item.IDNUM,
    part: item.PartsName,
    width: item.ReelWidth,
    pitch: item.SendPitch,
  }));
  return success(parsed);
};

const extractStockData = (content: string) => {
  const lines = content.trim().split("\n");

  const startIdx = lines.findIndex((line) => line.includes("[StockData]"));
  const endIdx = lines.findLastIndex((line) => line.includes("[NozzleStock]"));

  if (startIdx === -1) return failure("Missing [StockData] section");
  if (endIdx === -1) return failure("Missing [NozzleStock] section");
  if (startIdx >= endIdx)
    return failure("[StockData] appears after [NozzleStock]");

  const section = lines.slice(startIdx + 1, endIdx).join("\n");
  if (!section.trim())
    return failure("No data found between [StockData] and [NozzleStock]");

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
    N: number;
    PA: number;
    PB: number;
    IDNUM: number;
  }[];

  if (casted.length === 0) return failure("No valid parts found");

  const parsed = casted.map((item) => ({
    _id: item.IDNUM,
    feedAddress: item.N,
    partIdA: item.PA,
    partIdB: item.PB,
  }));

  return success(parsed);
};

export const CM602FeedLayoutExtractorUseCase = (content: string) => {
  const partsData = extractPartsData(content);
  const stockData = extractStockData(content);
  const data: FeedLayoutItem[] = [];
  if (!partsData.success) {
    return partsData;
  } else if (!stockData.success) {
    return stockData;
  }
  stockData.data.forEach((item) => {
    const machineType = "CM602";
    const tables = ["AF", "AR", "BF", "BR"];
    const feedNumber = parseInt(item.feedAddress.toString()[0]);
    const feedTypeNumber = item.feedAddress.toString()[1];
    const feedAddress = parseInt(item.feedAddress.toString().substring(2));
    const machineSeq = Math.ceil(feedNumber / 4);
    const tableSeq = (feedNumber - 1) % 4;
    const partA = partsData.data.find((part) => part._id === item.partIdA);
    const partB = partsData.data.find((part) => part._id === item.partIdB);
    if (partA) {
      const a = {
        feeder: feedAddress,
        machine: `${machineType}${tables[tableSeq]}-${feedTypeNumber === "2" ? "T" : "L"
          }${machineSeq}`,
        part: partA.part.toString(),
      };
      if (!data.find((_a) => _a.machine === a.machine && _a.part === a.part)) {
        data.push(a);
      }
    }
    if (partB) {
      const b = {
        feeder: feedAddress,
        machine: `${machineType}${tables[tableSeq]}-${feedTypeNumber === "2" ? "T" : "R"
          }${machineSeq}`,
        part: partB.part.toString(),
      };
      if (!data.find((_b) => _b.machine === b.machine && _b.part === b.part)) {
        data.push(b);
      }
    }
  });
  return success(data);
};
