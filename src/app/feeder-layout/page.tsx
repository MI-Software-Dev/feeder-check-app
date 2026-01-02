"use client";
import { observer } from "mobx-react";
import { FC } from "react";
import {
  ComparisonTable,
  FeedLayoutTable,
  MachineSelector,
  ProductionForm,
} from "./components";
import { feederLayoutStore } from "./store";

const Page: FC = observer(() => {
  const {
    form,
    errors,
    selectedMachine,
    machineFeederLayouts,
    keihinFeederLayouts,
    comparisonData,
    makeFileName,
    onClear,
    onSubmit,
    onFormChange,
    onSelectedMachineChange,
  } = feederLayoutStore;

  return (
    <div className="flex flex-col gap-y-6 text-base-content">
      <MachineSelector
        onChange={onSelectedMachineChange}
        value={selectedMachine}
      />
      <ProductionForm
        form={form}
        selectedMachine={selectedMachine}
        errors={errors}
        onClear={onClear}
        onSubmit={onSubmit}
        onChange={onFormChange}
      />
      <FeedLayoutTable
        fileName={makeFileName()}
        feedSettingData={keihinFeederLayouts}
        machineData={machineFeederLayouts}
      />
      <ComparisonTable data={comparisonData} />
    </div>
  );
});

export default Page;
