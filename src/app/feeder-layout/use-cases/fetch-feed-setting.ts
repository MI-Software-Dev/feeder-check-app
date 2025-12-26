import { failure, success } from "@/client/types";
import { withBasePath } from "@/client/utils";
import { FeedSettingItem } from "../types";

export const FetchFeedSettingUseCase = async (
  machine: string,
  model: string,
  dc: string,
  comment?: string
) => {
  try {
    const query = comment ? `?comment=${encodeURIComponent(comment??"")}` : "";

    const res = await fetch(
      withBasePath(["api", "ptm-keihin", machine, model, `${dc}${query}`]),
      {
        method: "GET",
      }
    );

    if (!res.ok) {
      return failure(`Request failed with status ${res.status}`);
    }

    const json = (await res.json()) as FeedSettingItem[];
    
    
    return success(json);
  } catch (error) {
    console.error("FetchFeedSettingUseCase error:", error);
    return failure("Unexpected error while fetching feed settings");
  }
};
