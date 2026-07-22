export default async function handler(req, res) {
  const username = "burlybirdmedia";

  try {
    const response = await fetch(`https://www.threads.net/@${username}`);
    const html = await response.text();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).send(html);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch Threads feed" });
  }
}
