import { InferType, object, string, mixed } from "yup";

const productionSchema = object({
  kitName: string()
    .required("Kit name is required")
    .matches(
      /^([A-Z]{3})(\d{4})\-([A-Z]{3})$/,
      "Kit name must be in format AAA0000-AAA"
    ),
  endDC: string()
    .required("End D/C is required")
    .matches(/^(\d+)$/, "End D/C must be numeric characters"),
  comment: string().default(""),
  machineFile: mixed<File>()
    .test("is-file", "Machine file must be a file", (value) => {
      return value instanceof File && value.name.length > 0 && value.size > 0;
    })
    .required(),
});

type ProductionSchema = InferType<typeof productionSchema>;
type ProductionSchemaError = Partial<Record<keyof ProductionSchema, string>>;

export { productionSchema };
export type { ProductionSchema, ProductionSchemaError };
