export interface ComparisonItem {
  part: string;
  type: "mismatch" | "missing in feeder layout"
  machine: string;
  machineFeeder: string;
  feedLayoutMachine: string;
  feedLayoutFeeder: string;
}
