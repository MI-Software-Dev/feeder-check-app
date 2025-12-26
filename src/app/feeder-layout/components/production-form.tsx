import { FC, useEffect, useRef } from "react";
import { ProductionSchema, ProductionSchemaError } from "../schema";

interface Props {
  form: ProductionSchema;
  errors: ProductionSchemaError;
  selectedMachine: string;
  onSubmit: () => void;
  onClear: () => void;
  onChange: (data: Partial<ProductionSchema>) => void;
}

export const ProductionForm: FC<Props> = ({
  form,
  errors,
  selectedMachine,
  onChange,
  onSubmit,
  onClear,
}) => {
  const isNotSupportedMachine = selectedMachine.startsWith("JUKI");
  const isMachineUpload =
    form.machineFile.name.length > 0 && form.machineFile.size > 0;
  const field = (title: string, name: keyof ProductionSchema) => {
    return (
      <fieldset className="fieldset">
        <label className="fieldset-label label font-bold text-md">
          {title}
        </label>
        <input
          className="input input-bordered w-full input-sm"
          type="text"
          name={name}
          value={form[name] as string}
          onChange={(e) => onChange?.({ [name]: e.target.value })}
        />
        {errors[name] && (
          <p className="text-sm text-error mt-1">{errors[name]}</p>
        )}
      </fieldset>
    );
  };
  const fileInput = (title: string, name: keyof ProductionSchema) => {
    const ref = useRef<HTMLInputElement>(null);
    useEffect(() => {
      if (!isMachineUpload && ref.current) {
        ref.current.value = "";
      }
    }, [form[name]]);

    return (
      <fieldset className="fieldset">
        <label className="fieldset-label label font-bold">{title}</label>
        <input
          ref={ref}
          hidden
          type="file"
          name={name}
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              onChange?.({ [name]: e.target.files[0] });
            }
          }}
        />
        <button
          className="btn btn-sm"
          onClick={() => {
            ref.current?.click();
          }}
        >
          Upload Machine File{" "}
          {isMachineUpload ? `: ${form.machineFile.name}` : ""}{" "}
        </button>
        {errors[name] && (
          <p className="text-sm text-error mt-1">{errors[name]}</p>
        )}
      </fieldset>
    );
  };

  return (
    <fieldset className="card shadow" disabled={isNotSupportedMachine}>
      <div className="card-body">
        <div className="card-title">
          <label>Production Form</label>
          {isNotSupportedMachine ? (
            <label>(Not supported for JUKI)</label>
          ) : (
            <></>
          )}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {field("Kit name", "kitName")}
          {field("End D/C", "endDC")}
          {field("Comment(Optional)", "comment")}
          {fileInput("Machine File", "machineFile")}
          <div className="w-full lg:col-span-2 gap-4 flex flex-wrap">
            <button
              className="btn btn-primary w-full lg:w-fit lg:px-10"
              onClick={onSubmit}
            >
              Submit
            </button>
            <button
              className="btn btn-warning w-full lg:w-fit lg:px-10"
              onClick={onClear}
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </fieldset>
  );
};
