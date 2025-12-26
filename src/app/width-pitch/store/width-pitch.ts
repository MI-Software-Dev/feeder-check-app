import { makeAutoObservable, runInAction } from "mobx";
import {
  CM602FileExtractorUseCase,
  CM602PartLibraryExtractorUseCase,
  CompareUseCase,
  NPMFileExtractorUseCase,
  NPMPartLibraryExtractorUseCase,
} from "../use-cases";
import { ComparisonItem, PartItem } from "../types";
import { machine } from "@/client/constant";
import Swal from "sweetalert2";

class WidthPitchStore {
  machinePartLibraryParser = {
    "SMT-NPM-3M": NPMPartLibraryExtractorUseCase,
    "CM602-2M": CM602PartLibraryExtractorUseCase,
  };
  machineFileParser = {
    "SMT-NPM-3M": NPMFileExtractorUseCase,
    "CM602-2M": CM602FileExtractorUseCase,
  };
  selectedMachine:
    | keyof typeof this.machineFileParser
    | keyof typeof this.machinePartLibraryParser = "SMT-NPM-3M";
  machineFile = null as File | null;
  partLibraryFile = null as File | null;
  machineData = [] as PartItem[];
  partLibraryData = [] as PartItem[];
  comparisonData = [] as ComparisonItem[];
  constructor() {
    makeAutoObservable(this);
  }

  clearSource = () => {
    this.machineFile = null;
    this.partLibraryFile = null;
    this.machineData = [];
    this.partLibraryData = [];
    this.comparisonData = [];
  };

  onMachineFileChange = (file: File) => {
    this.machineFile = file;
    const parser = this.machineFileParser[this.selectedMachine];
    file.text().then((text) => {
      const result = parser(text);
      runInAction(() => {
        if (result.success) {
          this.machineData = result.data;
          this.compareData();
        } else {
          this.machineData = [];
          this.machineFile = null;
          this.comparisonData = [];
          Swal.fire("Error", result.error.toString(), "error");
        }
      });
    });
  };

  onPartLibraryFileChange = (file: File) => {
    this.partLibraryFile = file;
    const parser = this.machinePartLibraryParser[this.selectedMachine];
    file.text().then((text) => {
      const result = parser(text);
      runInAction(() => {
        if (result.success) {
          this.partLibraryData = result.data;
          this.compareData();
        } else {
          this.partLibraryData = [];
          this.partLibraryFile = null;
          this.comparisonData = [];
          Swal.fire("Error", result.error.toString(), "error");
        }
      });
    });
  };

  onSelectedMachineChange = (machine: string) => {
    this.selectedMachine = machine as keyof typeof this.machineFileParser;
    this.clearSource();
  };
  compareData = () => {
    if (this.machineFile && this.partLibraryFile) {
      this.comparisonData = CompareUseCase(
        this.machineData,
        this.partLibraryData
      );
    }
  };
}

export const widthPitchStore = new WidthPitchStore();
