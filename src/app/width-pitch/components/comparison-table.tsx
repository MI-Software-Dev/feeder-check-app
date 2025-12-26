import { FC } from "react";
import { ComparisonItem } from "../types";

interface Props {
  data: ComparisonItem[];
}

export const ComparisonTable: FC<Props> = ({ data }) => {
  const exportToCSV = () => {
    const headers = [
      "Part",
      "Type",
      "Machine Width(mm)",
      "Machine Pitch(mm)",
      "Part Library Width(mm)",
      "Part Library Pitch(mm)",
    ];
    const csvContent = [
      headers.join(","),
      ...data.map((item) =>
        [
          item.part,
          item.type,
          item.machineWidth,
          item.machinePitch,
          item.partLibraryWidth,
          item.partLibraryPitch,
        ].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "comparison_data.csv");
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
                <th>Machine Width(mm)</th>
                <th>Machine Pitch(mm)</th>
                <th>Part Library Width(mm)</th>
                <th>Part Library Pitch(mm)</th>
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
                    <td>{item.machineWidth}</td>
                    <td>{item.machinePitch}</td>
                    <td>{item.partLibraryWidth}</td>
                    <td>{item.partLibraryPitch}</td>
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
            Export to CSV
          </button>
        </div>
      </div>
    </div>
  );
};
