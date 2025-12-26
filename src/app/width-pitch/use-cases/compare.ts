import { ComparisonItem, PartItem } from "../types";

export const CompareUseCase = (
  machineData: PartItem[],
  partLibraryData: PartItem[]
): ComparisonItem[] => {
  const isMismatch = (machinePartName: PartItem): boolean => {
    const partLibraryPart = partLibraryData.find(
      (part) => part.part === machinePartName.part
    );
    return partLibraryPart
      ? partLibraryPart.width !== machinePartName.width ||
          partLibraryPart.pitch !== machinePartName.pitch
      : true;
  };
  const isMissing = (machinePartName: PartItem) => {
    return !partLibraryData.find((part) => part.part === machinePartName.part);
  };

  return machineData
    .map((machinePart) => {
      const missing = isMissing(machinePart);
      if (missing) {
        return {
          part: machinePart.part,
          type: "missing in part library",
          machineWidth: machinePart.width,
          machinePitch: machinePart.pitch,
          partLibraryPitch: 0,
          partLibraryWidth: 0,
        } as ComparisonItem;
      } else {
        const mismatch = isMismatch(machinePart);
        if (mismatch) {
          return {
            part: machinePart.part,
            type: "mismatch",
            machineWidth: machinePart.width,
            machinePitch: machinePart.pitch,
            partLibraryWidth: partLibraryData.find(
              (part) => part.part === machinePart.part
            )!.width,
            partLibraryPitch: partLibraryData.find(
              (part) => part.part === machinePart.part
            )!.pitch,
          } as ComparisonItem;
        }
      }
    })
    .filter((item) => item !== undefined);
};
