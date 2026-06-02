import fs from "node:fs";
import path from "node:path";

let cachedBody;

function getLegacyBody() {
  if (cachedBody) return cachedBody;

  const html = fs.readFileSync(path.join(process.cwd(), "index.html"), "utf8");
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);

  if (!bodyMatch) {
    throw new Error("Could not find a body tag in index.html.");
  }

  cachedBody = bodyMatch[1]
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi, "");

  return cachedBody;
}

function sliceBetween(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker);

  if (start === -1 || end === -1 || end <= start) {
    throw new Error(`Could not extract legacy HTML between ${startMarker} and ${endMarker}.`);
  }

  return source.slice(start, end);
}

export function getLoaderHtml() {
  return sliceBetween(getLegacyBody(), '<div data-load-wrap=""', '<div data-transition-wrap=""');
}

export function getTransitionHtml() {
  return sliceBetween(getLegacyBody(), '<div data-transition-wrap=""', '<main data-page-name="Home"');
}

export function getHomePageHtml() {
  const body = getLegacyBody();
  const start = body.indexOf('<main data-page-name="Home"');
  const end = body.lastIndexOf("</main>");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Could not extract the main page from index.html.");
  }

  return body.slice(start, end + "</main>".length);
}
