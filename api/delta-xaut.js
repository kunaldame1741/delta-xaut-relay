export default async function handler(req, res) {
  try {
    const expiry = req.query.expiry_date ? `&expiry_date=${encodeURIComponent(req.query.expiry_date)}` : "";
    const url = `https://api.india.delta.exchange/v2/tickers?contract_types=call_options,put_options&underlying_asset_symbols=XAUT${expiry}`;

    const upstream = await fetch(url, {
      headers: {
        "Accept": "application/json",
        "User-Agent": "rest-client"
      }
    });

    const text = await upstream.text();
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=60");
    return res.status(upstream.status).send(text);
  } catch (err) {
    return res.status(502).json({ success: false, error: String(err.message || err) });
  }
}
