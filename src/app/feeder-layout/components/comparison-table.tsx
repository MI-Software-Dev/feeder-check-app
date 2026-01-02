import { FC } from "react";
import { ComparisonItem } from "../types";

interface Props {
  data: ComparisonItem[];
  fileName: string;
}

export const ComparisonTable: FC<Props> = ({ data, fileName }) => {
  const exportToCSV = () => {
    const headers = [
      "Part",
      "Type",
      "Machine",
      "Feed Layout Machine",
      "Machine Feeder",
      "Feed Layout Feeder",
    ];
    const csvContent = [
      headers.join(","),
      ...data.map((item) =>
        [
          item.part,
          item.type,
          item.machine,
          item.feedLayoutMachine,
          item.machineFeeder,
          item.feedLayoutFeeder,
        ].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${fileName}_comparison_data.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div className="card shadow">
      <div className="card-body">
        <div className="card-title">Comparison Table</div>
        <div className=" max-h-[60vh] overflow-y-auto">
          <table className="table table-xs table-pin-rows">
            <thead>
              <tr>
                <th>Part</th>
                <th>Type</th>
                <th>Machine</th>
                <th>Feed Layout Machine</th>
                <th>Machine Feeder</th>
                <th>Feed Layout Feeder</th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center">
                    No data available
                  </td>
                </tr>
              ) : (
                data.map((item, index) => (
                  <tr key={index} className="text-[12px]">
                    <td>{item.part}</td>
                    <td>{item.type}</td>
                    <td>{item.machine}</td>
                    <td>{item.feedLayoutMachine}</td>
                    <td>{item.machineFeeder}</td>
                    <td>{item.feedLayoutFeeder}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="card-actions">
          <button
            className="btn btn-warning"
            onClick={exportToCSV}
            disabled={data.length === 0}
          >
            Export {fileName} to CSV
          </button>
        </div>
      </div>
    </div>
  );
};
