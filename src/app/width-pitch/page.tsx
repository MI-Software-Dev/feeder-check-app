"use client";

import { machine } from "@/client/constant";
import { observer } from "mobx-react-lite";
import { FC, useRef } from "react";
import {
  DataSourceTable,
  DataSourceUploader,
  MachineSelector,
  ComparisonTable,
} from "./components";
import { widthPitchStore } from "./store";
import { basename } from "path";

const Page: FC = observer(() => {
  const {
    selectedMachine,
    machineFile,
    partLibraryFile,
    machineData,
    partLibraryData,
    comparisonData,
    clearSource,
    onMachineFileChange,
    onPartLibraryFileChange,
    onSelectedMachineChange,
  } = widthPitchStore;

  return (
    <div className="flex flex-col gap-y-6 text-base-content">
      <MachineSelector
        onChange={onSelectedMachineChange}
        value={selectedMachine}
      />
      <DataSourceUploader
        onMachineFileChange={onMachineFileChange}
        onPartLibraryFileChange={onPartLibraryFileChange}
        selectedMachine={selectedMachine}
        machineFileName={machineFile ? machineFile.name.split(".")[0] : ""}
        partLibraryFileName={
          partLibraryFile ? partLibraryFile.name.split(".")[0] : ""
        }
        onClearSource={clearSource}
      />
      <DataSourceTable
        partLibraryData={partLibraryData}
        machineData={machineData}
        machineFileName={machineFile ? machineFile.name.split(".")[0] : ""}
        partLibraryFileName={
          partLibraryFile ? partLibraryFile.name.split(".")[0] : ""
        }
      />
      <ComparisonTable data={comparisonData} />
    </div>
  );
});

export default Page;
