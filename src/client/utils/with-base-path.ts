import { join } from "path";

export const withBasePath = (paths: string[] | string) => {
  const basePath = "/feeder-check"; // fallback to empty string
  const pathArray = Array.isArray(paths) ? paths : [paths];
  return join(basePath, ...pathArray);
};
