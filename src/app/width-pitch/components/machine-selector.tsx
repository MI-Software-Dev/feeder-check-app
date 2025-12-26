import { machine } from "@/client/constant";
import { FC } from "react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export const MachineSelector: FC<Props> = ({ value, onChange }) => {
  return (
    <div className="card shadow">
      <div className="card-body">
        <div className="card-title">Select Machine</div>
        <select
          className="select select-sm w-full"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {machine.map((mch, idx) => (
            <option key={idx} value={mch} defaultChecked={idx === 0}>
              {mch}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
