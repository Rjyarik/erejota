import { drivePurpose } from "@/lib/drive-purpose";

const GATEWAY = "https://connector-gateway.lovable.dev/google_drive/drive/v3";
const FOLDER = "1EMmmgX5kl6CNlJRskcQ3Wai7GSUrcn0Z";

export type DriveItem = {
  id: string;
  name: string;
  kind: "video" | "image";
  thumb: boolean;
  /** What the file was made for, read from its folder and name. */
  purpose: ReturnType<typeof drivePurpose>;
};

let cache: { at: number; items: DriveItem[]; thumbs: Map<string, string> } | null = null;

export function driveHeaders(): Record<string, string> {
  const a = process.env["LOVABLE_API_KEY"];
  const b = process.env["GOOGLE_DRIVE_API_KEY"];
  if (!a || !b) throw new Error("Drive not configured");
  return { Authorization: `Bearer ${a}`, "X-Connection-Api-Key": b };
}

type RawFile = { id: string; name: string; mimeType: string; createdTime?: string; thumbnailLink?: string };
type Listed = RawFile & { path: string };

async function listChildren(parent: string): Promise<RawFile[]> {
  const out: RawFile[] = [];
  let pageToken = "";
  do {
    const q = new URLSearchParams({
      q: `'${parent}' in parents and trashed=false and (mimeType contains 'video/' or mimeType contains 'image/' or mimeType='application/vnd.google-apps.folder')`,
      fields: "nextPageToken,files(id,name,mimeType,createdTime,thumbnailLink)",
      pageSize: "200",
    });
    if (pageToken) q.set("pageToken", pageToken);
    const r = await fetch(`${GATEWAY}/files?${q}`, { headers: driveHeaders() });
    if (!r.ok) throw new Error(`Drive list failed [${r.status}]: ${await r.text()}`);
    const j = (await r.json()) as { files: RawFile[]; nextPageToken?: string };
    out.push(...j.files);
    pageToken = j.nextPageToken ?? "";
  } while (pageToken);
  return out;
}

/** Lists videos and images in the portfolio folder and all its subfolders, newest first; cached 10 minutes. */
export async function listDrive() {
  if (cache && Date.now() - cache.at < 600_000) return cache;
  const files: Listed[] = [];
  try {
    const queue: { id: string; path: string }[] = [{ id: FOLDER, path: "" }];
    const seen = new Set(queue.map((q) => q.id));
    // Bounded walk so a huge tree cannot stall the request.
    while (queue.length && seen.size <= 60) {
      const batch = queue.splice(0, 6);
      const lists = await Promise.all(batch.map((b) => listChildren(b.id)));
      batch.forEach((b, i) => {
        for (const f of lists[i] ?? []) {
          const path = b.path ? `${b.path}/${f.name}` : f.name;
          if (f.mimeType === "application/vnd.google-apps.folder") {
            if (!seen.has(f.id)) {
              seen.add(f.id);
              queue.push({ id: f.id, path });
            }
          } else files.push({ ...f, path });
        }
      });
    }
  } catch (e) {
    console.error(e);
    if (cache) return cache;
    throw new Error("Drive unavailable");
  }
  files.sort((x, y) => (y.createdTime ?? "").localeCompare(x.createdTime ?? ""));
  const thumbs = new Map<string, string>();
  const items = files.slice(0, 200).map((f) => {
    if (f.thumbnailLink) thumbs.set(f.id, f.thumbnailLink.replace(/=s\d+$/, "=s800"));
    return {
      id: f.id,
      name: f.name.replace(/\.[^.]+$/, "").replace(/[_]+/g, " ").trim(),
      kind: f.mimeType.startsWith("video/") ? ("video" as const) : ("image" as const),
      thumb: !!f.thumbnailLink,
      purpose: drivePurpose(f.path),
    };
  });
  cache = { at: Date.now(), items, thumbs };
  return cache;
}

export const driveMediaUrl = (id: string) => `${GATEWAY}/files/${id}?alt=media`;
