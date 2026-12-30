/**
 * Instant Bing / Yandex / Seznam / Naver indexing via the official IndexNow protocol.
 * Run AFTER deploying surgynex.com live on GitHub Pages:
 *   npm run seo:indexnow
 */

const HOST = "surgynex.com";
const KEY = "7f4e9c2a8b1d6e0f3a5c8d2e9b4f1a6c";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/products/`,
  `https://${HOST}/products/spine-robotics/`,
  `https://${HOST}/products/xvr/`,
  `https://${HOST}/products/live/`,
  `https://${HOST}/products/droc/`,
  `https://${HOST}/research/`,
  `https://${HOST}/research/omnispine/`,
  `https://${HOST}/research/omnicbct/`,
  `https://${HOST}/research/v7/`,
  `https://${HOST}/compatibility/`,
  `https://${HOST}/beta/`,
  `https://${HOST}/about/`,
  `https://${HOST}/contact/`,
];

async function submitIndexNow() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST,
  };

  console.log(`Submitting ${URL_LIST.length} canonical URLs for ${HOST} to IndexNow...`);

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (response.ok) {
    console.log(`IndexNow accepted (${response.status} ${response.statusText}).`);
  } else {
    const text = await response.text();
    console.error(`IndexNow submission failed (${response.status}): ${text}`);
    process.exitCode = 1;
  }
}

submitIndexNow();
