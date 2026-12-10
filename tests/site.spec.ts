import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", lang: "en", locale: "en_US", tagline: "Software engineer", other: "/es/" },
  { path: "/es/", lang: "es", locale: "es_ES", tagline: "Ingeniero de software", other: "/" },
];

for (const page of pages) {
  test(`${page.path} carga en su idioma`, async ({ page: p }) => {
    const failed: string[] = [];
    p.on("response", (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`));
    const response = await p.goto(page.path);
    await p.evaluate(() => document.fonts.ready);
    expect(failed).toEqual([]);
    expect(await p.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").length)).toBeGreaterThan(0);
    expect(response?.status()).toBe(200);
    await expect(p.locator("html")).toHaveAttribute("lang", page.lang);
    await expect(p.locator("h1")).toHaveText("Javier FranciscoDibo Gómez");
    await expect(p.getByText(page.tagline).first()).toBeVisible();
    await expect(p.locator('meta[property="og:locale"]')).toHaveAttribute("content", page.locale);
    await expect(p.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://dibogomez.com${page.path}`);
  });

  test(`${page.path} lleva hreflang`, async ({ page: p }) => {
    await p.goto(page.path);
    const alternates = await p
      .locator('link[rel="alternate"]')
      .evaluateAll((links) => links.map((l) => [l.getAttribute("hreflang"), l.getAttribute("href")]));
    expect(alternates).toEqual([
      ["en", "https://dibogomez.com/"],
      ["es", "https://dibogomez.com/es/"],
      ["x-default", "https://dibogomez.com/"],
    ]);
  });

  test(`${page.path} enlaza bien dentro de la web`, async ({ page: p, request }) => {
    await p.goto(page.path);
    const hrefs = await p.locator("a[href^='/']").evaluateAll((links) => links.map((l) => l.getAttribute("href")!));
    expect(hrefs).toEqual([page.other]);
    for (const href of hrefs) expect((await request.get(href)).status()).toBe(200);
    await p.locator(`a[href='${page.other}']`).click();
    await expect(p).toHaveURL(page.other);
  });
}
