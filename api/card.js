import { head } from "@vercel/blob";

export default async function handler(req, res) {
  const id = String(req.query.id || "");
  if (!/^[a-z0-9]{6,20}$/.test(id)) return res.status(400).json({ error: "Bad id" });
  try {
    const meta = await head(`cards/${id}.json`);
    const r = await fetch(meta.url);
    if (!r.ok) throw new Error("missing");
    res.setHeader("Content-Type", "application/json");
    // cards never change once sent
    res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=31536000, immutable");
    return res.status(200).send(await r.text());
  } catch (e) {
    return res.status(404).json({ error: "Card not found" });
  }
}
