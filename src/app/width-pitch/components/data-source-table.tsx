import { FC, useState } from "react";
import { PartItem } from "../types";
import { log } from "console";
interface Props {
  machineData: PartItem[];
  partLibraryData: PartItem[];
  machineFileName: string;
  partLibraryFileName: string;
}

export const DataSourceTable: FC<Props> = ({
  machineData,
  partLibraryData,
  machineFileName,
  partLibraryFileName,
}) => {
  const [selectedTab, setSelectedTab] = useState<"machine" | "partLibrary">(
    "machine"
  );
  const data = selectedTab == "machine" ? machineData : partLibraryData;

  const fileName =
    selectedTab == "machine" ? machineFileName : partLibraryFileName;

  const exportToCSV = () => {
    const headers = ["Part", "Width(mm)", "Pitch(mm)"];
    const rows = data.map((row) => [row.part, row.width, row.pitch]);
    let csvContent = headers.join(",") + "\n";
    rows.forEach((row) => {
      csvContent += row.join(",") + "\n";
    });
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${fileName}_width_pitch_data.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="card shadow">
      <div className="card-body">
        <div className="card-title flex flex-col items-start">
          <label>Data Source Table</label>
          <div className="tabs" role="tablist">
            <input
              type="radio"
              name="my_tabs_1" // ✅ SAME name
              role="tab"
              className="tab"
              aria-label="Machine"
              defaultChecked
              onClick={() => setSelectedTab("machine")}
            />
            <input
              type="radio"
              name="my_tabs_1" // ✅ SAME name
              role="tab"
              className="tab"
              aria-label="Part Library"
              onClick={() => setSelectedTab("partLibrary")}
            />
          </div>
        </div>
        <div className=" max-h-[60vh] overflow-y-auto">
          <table className="table table-xs table-pin-rows">
            <thead>
              <tr>
                <th>Part</th>
                <th>Width(mm)</th>
                <th>Pitch(mm)</th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center">
                    No data available
                  </td>
                </tr>
              ) : (
                data.map((row, index) => (
                  <tr key={index} className="text-[12px]">
                    <td>{row.part}</td>
                    <td>{row.width}</td>
                    <td>{row.pitch}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="card-actions">
          <button
            className="btn btn-success text-base-content"
            onClick={exportToCSV}
            disabled={data.length === 0}
          >
            {data.length === 0
              ? "No Data to Export"
              : `Export ${fileName} Data to CSV`}
          </button>
        </div>
      </div>
    </div>
  );
};
