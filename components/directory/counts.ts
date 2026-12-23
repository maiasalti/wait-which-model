import type { DirectoryKey } from "@/lib/directory";

const NOUN: Record<DirectoryKey, [one: string, many: string]> = {
  models: ["model", "models"],
  "image-models": ["image model", "image models"],
  "video-models": ["video model", "video models"],
  "world-models": ["world model", "world models"],
  "voice-models": ["voice model", "voice models"],
  harnesses: ["harness", "harnesses"],
  agents: ["agent", "agents"],
  features: ["feature", "features"],
  companies: ["company", "companies"],
};

/** "1 agent", "12 image models". */
export const countOf = (key: DirectoryKey, n: number) => `${n} ${NOUN[key][n === 1 ? 0 : 1]}`;
