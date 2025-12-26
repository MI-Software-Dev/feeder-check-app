"use client";
import { observer } from "mobx-react";
import { FC } from "react";
import { FeedLayoutTable, MachineSelector, ProductionForm } from "./components";
import { feederLayoutStore } from "./store";

const Page: FC = observer(() => {
  const {
    form,
    errors,
    selectedMachine,
    machineFeederLayouts,
    keihinFeederLayouts,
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
    </div>
  );
});

export default Page;
