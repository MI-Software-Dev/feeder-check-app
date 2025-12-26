export interface ComparisonItem {
  part: string;
  type: "mismatch" | "missing in part library" | "missing in machine";
  machineWidth?: number;
  machinePitch?: number;
  partLibraryWidth?: number;
  partLibraryPitch?: number;
}
