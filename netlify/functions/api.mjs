const ALLOWED_REQUEST_HEADERS = ["accept", "authorization", "content-type"];
const ALLOWED_RESPONSE_HEADERS = ["content-type", "content-disposition"];

function getTargetUrl(event, backendUrl) {
  const marker = "/.netlify/functions/api/";
  const path = event.path.includes(marker)
    ? event.path.slice(event.path.indexOf(marker) + marker.length)
    : event.path.replace(/^\/api\/?/, "");
  const base = backendUrl.endsWith("/") ? backendUrl : `${backendUrl}/`;
  const target = new URL(path, base);

  if (target.origin !== new URL(base).origin) {
    throw new Error("Invalid proxy target");
  }

  const query = event.rawQuery || event.rawQueryString;
  if (query) target.search = query;
  return target;
}

export async function handler(event) {
  const backendUrl = process.env.REACT_APP_BASE_URL;
  const apiKey = process.env.REACT_APP_API_KEY;

  if (!backendUrl || !apiKey) {
    console.error("API proxy environment variables are not configured");
    return {
      statusCode: 503,
      headers: { "content-type": "application/json", "cache-control": "no-store" },
      body: JSON.stringify({ detail: "Service temporarily unavailable" }),
    };
  }

  try {
    const target = getTargetUrl(event, backendUrl);
    const headers = new Headers({ "X-API-KEY": apiKey });

    for (const name of ALLOWED_REQUEST_HEADERS) {
      const value = event.headers?.[name];
      if (value) headers.set(name, value);
    }

    const method = event.httpMethod || "GET";
    const response = await fetch(target, {
      method,
      headers,
      body:
        method === "GET" || method === "HEAD"
          ? undefined
          : event.isBase64Encoded
            ? Buffer.from(event.body || "", "base64")
            : event.body,
      signal: AbortSignal.timeout(15_000),
      redirect: "manual",
    });

    const responseHeaders = { "cache-control": "no-store" };
    for (const name of ALLOWED_RESPONSE_HEADERS) {
      const value = response.headers.get(name);
      if (value) responseHeaders[name] = value;
    }

    return {
      statusCode: response.status,
      headers: responseHeaders,
      body: await response.text(),
    };
  } catch (error) {
    console.error("API proxy request failed", error instanceof Error ? error.message : error);
    return {
      statusCode: 502,
      headers: { "content-type": "application/json", "cache-control": "no-store" },
      body: JSON.stringify({ detail: "Upstream service unavailable" }),
    };
  }
}
