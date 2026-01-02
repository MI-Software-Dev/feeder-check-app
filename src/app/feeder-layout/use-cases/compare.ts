import { ComparisonItem, FeedLayoutItem } from "../types";

export const CompareUseCase = (
  machineData: FeedLayoutItem[],
  feederLayoutData: FeedLayoutItem[]
): ComparisonItem[] => {
  const isMismatch = (machinePartName: FeedLayoutItem): boolean => {
    const feederLayoutPart = feederLayoutData.find(
      (part) => part.part === machinePartName.part
    );
    return feederLayoutPart
      ? feederLayoutPart.feeder !== machinePartName.feeder ||
          feederLayoutPart.machine !== machinePartName.machine
      : true;
  };
  const isMissing = (machinePartName: FeedLayoutItem) => {
    return !feederLayoutData.find((part) => part.part === machinePartName.part);
  };

  return machineData
    .map((machinePart) => {
      const missing = isMissing(machinePart);
      if (missing) {
        return {
          part: machinePart.part,
          type: "missing in feeder layout",
          machine: machinePart.machine,
          machineFeeder: machinePart.feeder.toString(),
          feedLayoutMachine: "",
          feedLayoutFeeder: "",
        } as ComparisonItem;
      } else {
        const mismatch = isMismatch(machinePart);
        if (mismatch) {
          return {
            part: machinePart.part,
            type: "mismatch",
            machine: machinePart.machine,
            machineFeeder: machinePart.feeder.toString(),
            feedLayoutMachine: feederLayoutData.find(
              (part) => part.part === machinePart.part
            )!.machine,
            feedLayoutFeeder: feederLayoutData
              .find((part) => part.part === machinePart.part)!
              .feeder.toString(),
          } as ComparisonItem;
        }
      }
    })
    .filter((item) => item !== undefined);
};
