import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const origin = "https://airow-farsi-chat-hub.lovable.app";
const xml = readFileSync("public/sitemap.xml", "utf8");

describe("Public sitemap", () => {
  it("contains exactly the requested public routes in valid sitemap XML", () => {
    const document = new DOMParser().parseFromString(xml, "application/xml");
    expect(document.querySelector("parsererror")).toBeNull();
    expect(document.documentElement.localName).toBe("urlset");
    expect(document.documentElement.namespaceURI).toBe("http://www.sitemaps.org/schemas/sitemap/0.9");
    const urls = Array.from(document.getElementsByTagName("loc"), (node) => node.textContent);
    expect(urls).toEqual([
      "/", "/pricing", "/features/writing-translation", "/guide", "/blog",
      "/about", "/contact", "/faq", "/terms", "/privacy",
    ].map((path) => `${origin}${path}`));
    expect(document.getElementsByTagName("lastmod").length).toBe(0);
  });

  it("excludes private and error routes", () => {
    const document = new DOMParser().parseFromString(xml, "application/xml");
    const urls = Array.from(document.getElementsByTagName("loc"), (node) => node.textContent);
    for (const path of ["/chat", "/dashboard", "/login", "/404"]) {
      expect(urls).not.toContain(`${origin}${path}`);
    }
  });

  it("references the public sitemap in robots.txt while preserving crawler access", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots.split(/\r?\n/)).toContain(`Sitemap: ${origin}/sitemap.xml`);
    for (const agent of ["Googlebot", "Bingbot", "Twitterbot", "facebookexternalhit", "*"]) {
      expect(robots).toContain(`User-agent: ${agent}\nAllow: /`);
    }
  });
});