import { makeAutoObservable, runInAction } from "mobx";
import {
  productionSchema,
  ProductionSchema,
  ProductionSchemaError,
} from "../schema";
import { ComparisonItem, FeedLayoutItem } from "../types";
import {
  CM602FeedLayoutExtractorUseCase,
  CompareUseCase,
  FetchFeedSettingUseCase,
  NPMFeedLayoutExtractorUseCase,
} from "../use-cases";
import Swal from "sweetalert2";

class FeederLayoutStore {
  // Store implementation
  machineFileParser = {
    "SMT-NPM-3M": NPMFeedLayoutExtractorUseCase,
    "CM602-2M": CM602FeedLayoutExtractorUseCase,
  };
  selectedMachine: keyof typeof this.machineFileParser = "SMT-NPM-3M";
  form: ProductionSchema = {
    comment: "",
    endDC: "",
    kitName: "",
    machineFile: new File([], ""),
  };
  errors: ProductionSchemaError = {};
  machineFeederLayouts: FeedLayoutItem[] = [];
  keihinFeederLayouts: FeedLayoutItem[] = [];
  comparisonData: ComparisonItem[] = [];
  constructor() {
    makeAutoObservable(this);
  }

  makeFileName = () =>
    `${this.form.kitName} S.${this.form.endDC} ${this.form.comment}`.trim();

  onSelectedMachineChange = (machine: string) => {
    this.selectedMachine = machine as keyof typeof this.machineFileParser;
    this.onClear();
  };

  onFormChange = (updatedFields: Partial<ProductionSchema>) => {
    this.form = { ...this.form, ...updatedFields };
  };
  onClear = () => {
    this.machineFeederLayouts = [];
    this.keihinFeederLayouts = [];
    this.form = {
      comment: "",
      endDC: "",
      kitName: "",
      machineFile: new File([], ""),
    };
    this.errors = {};
    this.comparisonData = [];
  };

  preparingData = async () => {
    const result = await FetchFeedSettingUseCase(
      this.selectedMachine,
      this.form.kitName,
      this.form.endDC,
      this.form.comment
    );
    const machineFileText = await this.form.machineFile.text();
    runInAction(() => {
      const parser = this.machineFileParser[this.selectedMachine];
      const machineParseResult = parser(machineFileText);
      if (machineParseResult.success) {
        this.machineFeederLayouts = machineParseResult.data;
      } else {
        Swal.fire("Error", machineParseResult.error);
      }
      if (result.success) {
        this.keihinFeederLayouts = result.data.map((item) => {
          return {
            feeder: parseInt(item.FEEDER.trim()),
            part: item.PARTS,
            machine: item.MACHINE,
          };
        }) as FeedLayoutItem[];
      } else {
        Swal.fire("Error", result.error);
      }
    });
  };

  compareFeedLayout = async () => {
    await this.preparingData();
    this.comparisonData =  CompareUseCase(this.machineFeederLayouts,this.keihinFeederLayouts)
  };

  onSubmit = async () => {
    try {
      const valid = await productionSchema.validate(this.form, {
        abortEarly: false,
      });
      await this.compareFeedLayout();
    } catch (err: any) {
      if (err.name === "ValidationError") {
        const fieldErrors: ProductionSchemaError = {};
        err.inner.forEach((e: any) => {
          if (e.path) {
            fieldErrors[e.path as keyof ProductionSchema] = e.message;
          }
        });
        runInAction(() => {
          this.errors = fieldErrors;
        });
      }
    }
  };
}
export const feederLayoutStore = new FeederLayoutStore();
