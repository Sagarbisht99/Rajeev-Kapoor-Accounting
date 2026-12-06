#!/usr/bin/env node
/**
 * Crawl every URL in /sitemap.xml and run baseline SEO checks.
 *
 * Usage:
 *   npm run seo:audit
 *   SEO_BASE_URL=https://websetu.live npm run seo:audit
 */

const base = (process.env.SEO_BASE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#x2F;/g, "/");
}

function getMeta(html, name) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const key = tag.match(/\b(?:name|property)="([^"]+)"/i)?.[1];
    if (key?.toLowerCase() === name.toLowerCase()) {
      return decodeEntities(tag.match(/\bcontent="([^"]*)"/i)?.[1] ?? "");
    }
  }
  return "";
}

function getLink(html, rel) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const rels = tag.match(/\brel="([^"]+)"/i)?.[1]?.split(/\s+/) ?? [];
    if (rels.includes(rel)) {
      return tag.match(/\bhref="([^"]*)"/i)?.[1] ?? "";
    }
  }
  return "";
}

function jsonLdTypes(html) {
  const types = new Set();
  const scripts =
    html.match(
      /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
    ) || [];

  for (const script of scripts) {
    const body = script
      .replace(/^<script[^>]*>/i, "")
      .replace(/<\/script>$/i, "");
    try {
      const data = JSON.parse(body);
      const nodes = Array.isArray(data) ? data : [data];
      for (const node of nodes) {
        const graph = Array.isArray(node?.["@graph"]) ? node["@graph"] : [node];
        for (const item of graph) {
          const type = item?.["@type"];
          if (Array.isArray(type)) type.forEach((t) => types.add(t));
          else if (type) types.add(type);
        }
      }
    } catch {
      types.add("INVALID_JSON_LD");
    }
  }

  return { types: [...types], count: scripts.length };
}

async function crawl() {
  const sitemapRes = await fetch(`${base}/sitemap.xml`, {
    headers: { "user-agent": "WebSetuSEOAudit/1.0" },
  });

  if (!sitemapRes.ok) {
    throw new Error(`Sitemap returned HTTP ${sitemapRes.status}`);
  }

  const sitemap = await sitemapRes.text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => match[1],
  );

  if (urls.length === 0) throw new Error("No URLs found in sitemap.xml");

  const siteOrigin = new URL(urls[0]).origin;
  const issues = [];

  console.log(`\nSEO audit — ${urls.length} URLs from ${siteOrigin}\n`);

  for (const absolute of urls) {
    const url = new URL(absolute);
    const localUrl = `${base}${url.pathname}${url.search}`;
    const res = await fetch(localUrl, {
      headers: { "user-agent": "WebSetuSEOAudit/1.0" },
      redirect: "follow",
    });
    const html = await res.text();

    const title = decodeEntities(
      html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "",
    );
    const description = getMeta(html, "description");
    const canonical = getLink(html, "canonical");
    const robots = getMeta(html, "robots");
    const ogTitle = getMeta(html, "og:title");
    const ogImage = getMeta(html, "og:image");
    const twitterCard = getMeta(html, "twitter:card");
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    const schema = jsonLdTypes(html);
    const images = html.match(/<img\b[^>]*>/gi) || [];
    const imagesWithoutAlt = images.filter((img) => !/\balt="/i.test(img));
    const oldDomainLinks = (
      html.match(/https?:\/\/websetu\.in(?=[/"'\s])/gi) || []
    ).length;

    const canonicalPath = canonical ? new URL(canonical).pathname : "";
    const expectedPath = url.pathname === "" ? "/" : url.pathname;
    const canonicalMatches =
      canonicalPath === expectedPath ||
      canonicalPath === `${expectedPath}/` ||
      (expectedPath === "/" && canonicalPath === "");
    const canonicalOrigin = canonical ? new URL(canonical).origin : "";

    const points = [];
    if (res.status !== 200) points.push(`HTTP ${res.status}`);
    if (title.length < 25 || title.length > 65)
      points.push(`title ${title.length} chars`);
    if (description.length < 70 || description.length > 165)
      points.push(`description ${description.length} chars`);
    if (!canonical) points.push("missing canonical");
    else if (!canonicalMatches) points.push("canonical path mismatch");
    if (canonicalOrigin && canonicalOrigin !== siteOrigin)
      points.push(`canonical origin ${canonicalOrigin}`);
    if (/noindex/i.test(robots)) points.push("noindex");
    if (h1Count !== 1) points.push(`${h1Count} h1 tags`);
    if (schema.types.includes("INVALID_JSON_LD"))
      points.push("invalid JSON-LD");
    if (!ogTitle) points.push("missing og:title");
    if (!ogImage) points.push("missing og:image");
    if (!twitterCard) points.push("missing twitter:card");
    if (imagesWithoutAlt.length > 0)
      points.push(`${imagesWithoutAlt.length} img without alt`);
    if (oldDomainLinks > 0)
      points.push(`${oldDomainLinks} old-domain links`);

    const status = points.length === 0 ? "PASS" : "WARN";
    console.log(
      `${status}  ${expectedPath.padEnd(58)} title:${String(title.length).padStart(2)} desc:${String(description.length).padStart(3)} h1:${h1Count} schema:${schema.count}`,
    );

    if (points.length > 0) {
      issues.push({ path: expectedPath, points });
    }
  }

  if (issues.length === 0) {
    console.log("\nAll sitemap pages passed the baseline SEO checks.\n");
    return;
  }

  console.log(`\n${issues.length} page(s) need attention:`);
  for (const issue of issues) {
    console.log(`  ${issue.path}: ${issue.points.join(", ")}`);
  }
  console.log("");
}

crawl().catch((error) => {
  console.error(error);
  process.exit(1);
});
