import { FC, useState } from "react";
import { FeedLayoutItem, FeedSettingItem } from "../types";
interface Props {
  feedSettingData: FeedLayoutItem[];
  machineData: FeedLayoutItem[];
  fileName: string;
}
export const FeedLayoutTable: FC<Props> = ({
  feedSettingData,
  machineData,
  fileName,
}) => {
  const [selectedTab, setSelectedTab] = useState<"machine" | "feedSetting">(
    "machine"
  );
  const data = selectedTab == "machine" ? machineData : feedSettingData;

  const exportToCSV = () => {
    const headers = ["Part", "Machine", "Feeder"];
    const rows = data.map((row) => [row.part, row.machine, row.feeder]);
    let csvContent = headers.join(",") + "\n";
    rows.forEach((row) => {
      csvContent += row.join(",") + "\n";
    });
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `${fileName}_${selectedTab == "machine" ? "ncdata" : "keihin"}.csv`
    );
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div className="card shadow">
      <div className="card-body">
        <div className="card-title flex flex-col items-start">
          <label>Feed Layout Table</label>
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
              aria-label="Feed Setting"
              onClick={() => setSelectedTab("feedSetting")}
            />
          </div>
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          <table className="table table-xs table-pin-rows">
            <thead>
              <tr>
                <th>Part</th>
                <th>Machine</th>
                <th>Feeder</th>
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
                    <td>{row.machine}</td>
                    <td>{row.feeder}</td>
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
              : `Export ${fileName} ${
                  selectedTab == "machine" ? "ncdata" : "keihin"
                } Data to CSV`}
          </button>
        </div>
      </div>
    </div>
  );
};
