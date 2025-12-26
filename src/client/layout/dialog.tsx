import { FC } from "react";

export const Dialog: FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="modal modal-open">
      <div className="modal-box">{children}</div>
    </div>
  );
};
