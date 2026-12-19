import { firstBroadcast } from "@/app/lib/radio-library";
import { loadRadioLibrary } from "@/app/lib/radio-storage";

export async function GET() {
  try {
    const { tracks } = await loadRadioLibrary();
    return Response.json({ tracks }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Could not load the radio playlist", error);
    return Response.json({ tracks: firstBroadcast }, { headers: { "Cache-Control": "no-store" } });
  }
}
