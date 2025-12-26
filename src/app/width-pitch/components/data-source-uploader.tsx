import { FC, useRef } from "react";
interface Props {
  onMachineFileChange: (file: File) => void;
  onPartLibraryFileChange: (file: File) => void;
  onClearSource: () => void;
  machineFileName: string;
  partLibraryFileName: string;
  selectedMachine: string;
}

export const DataSourceUploader: FC<Props> = ({
  onMachineFileChange,
  onPartLibraryFileChange,
  onClearSource,
  machineFileName,
  partLibraryFileName,
  selectedMachine,
}) => {
  const machineFileInputRef = useRef<HTMLInputElement>(null);
  const partLibraryFileInputRef = useRef<HTMLInputElement>(null);
  const isNotSupportedMachine = selectedMachine.startsWith("JUKI");
  return (
    <div className="card shadow">
      <div className="card-body">
        <div className="card-title">Upload Data Source</div>
        <div className="grid gird-cols md:grid-cols-2 gap-6">
          <input
            type="file"
            id="fileInput"
            hidden
            ref={machineFileInputRef}
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                onMachineFileChange(e.target.files[0]);
              }
            }}
          />
          <input
            type="file"
            id="fileInput"
            hidden
            ref={partLibraryFileInputRef}
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                
                onPartLibraryFileChange(e.target.files[0]);
              }
            }}
          />
          <button
            className="btn p-6"
            disabled={isNotSupportedMachine}
            onClick={() => {
              machineFileInputRef.current?.click();
            }}
          >
            Machine File{" "}
            {isNotSupportedMachine
              ? "(Not supported for JUKI)"
              : machineFileName
              ? `: ${machineFileName}`
              : ""}
          </button>
          <button
            className="btn p-6"
            disabled={isNotSupportedMachine}
            onClick={() => {
              partLibraryFileInputRef.current?.click();
            }}
          >
            Part Library{" "}
            {isNotSupportedMachine
              ? "(Not supported for JUKI)"
              : partLibraryFileName
              ? `: ${partLibraryFileName}`
              : ""}
          </button>
        </div>
        <div className="card-actions">
          <button
            className="btn btn-warning text-base-content"
            onClick={() => {
              onClearSource();
              machineFileInputRef.current!.value = "";
              partLibraryFileInputRef.current!.value = "";
            }}
          >
            Clear Source
          </button>
        </div>
      </div>
    </div>
  );
};
