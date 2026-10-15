import type { SeoPageDefinition } from "@/config/types";
import rawPages from "./generated/pages.json";
import downloadPage from "./generated/download.json";

export const corePages = [...rawPages, downloadPage] as SeoPageDefinition[];
