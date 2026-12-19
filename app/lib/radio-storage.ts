import { getCloudflareContext } from "@opennextjs/cloudflare";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { firstBroadcast, validateRadioLibrary, type RadioTrack } from "./radio-library";

type RadioKV = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
};

const key = "playlist-v1";
const localDirectory = () => join(process.cwd(), ".radio-data");

export function getRadioEnvironment() {
  if (process.env.NODE_ENV === "development") return undefined;
  // The synchronous lookup reads the context already provided by the Worker.
  // A regular Node production build can render the seed without a binding.
  try {
    const { env } = getCloudflareContext();
    return env as { RADIO_LIBRARY?: RadioKV; RADIO_ADMIN_TOKEN?: string };
  } catch {
    return undefined;
  }
}

export async function loadRadioLibrary() {
  const kv = getRadioEnvironment()?.RADIO_LIBRARY;
  if (kv) {
    const stored = await kv.get(key);
    return { tracks: stored === null ? firstBroadcast : validateRadioLibrary(JSON.parse(stored)), writable: true };
  }

  if (process.env.NODE_ENV === "development") {
    try {
      const file = await readFile(join(localDirectory(), "playlist.json"), "utf8");
      return { tracks: validateRadioLibrary(JSON.parse(file)), writable: true };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      return { tracks: firstBroadcast, writable: true };
    }
  }

  return { tracks: firstBroadcast, writable: false };
}

export async function saveRadioLibrary(tracks: RadioTrack[]) {
  const kv = getRadioEnvironment()?.RADIO_LIBRARY;
  const data = JSON.stringify(tracks, null, 2) + "\n";
  if (kv) {
    await kv.put(key, data);
    return true;
  }
  if (process.env.NODE_ENV !== "development") return false;

  const directory = localDirectory();
  await mkdir(directory, { recursive: true });
  const temp = join(directory, `playlist-${crypto.randomUUID()}.tmp`);
  await writeFile(temp, data);
  await rename(temp, join(directory, "playlist.json"));
  return true;
}
