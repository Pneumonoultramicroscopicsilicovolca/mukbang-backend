export default async function handler(req, res) {
  const { query } = req.query;

  const response = await fetch(
    `https://api.pexels.com/videos/search?query=${query} mukbang&per_page=5`,
    {
      headers: {
        Authorization: process.env.PEXELS_API_KEY
      }
    }
  );

  const data = await response.json();
  res.status(200).json(data);
}
