import { put } from "@vercel/blob";

const MAX_BYTES = 4_000_000;
const id = () => Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!process.env.BLOB_READ_WRITE_TOKEN) return res.status(503).json({ error: "Photo storage is not set up" });
  const card = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  if (!card || card.v !== 2 || !card.front || !card.back) return res.status(400).json({ error: "Not a card" });
  const json = JSON.stringify(card);
  if (json.length > MAX_BYTES) return res.status(413).json({ error: "Card is too big" });
  const key = id();
  await put(`cards/${key}.json`, json, { access: "public", contentType: "application/json", addRandomSuffix: false });
  return res.status(200).json({ id: key });
}
