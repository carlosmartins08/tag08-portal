import { expect, test } from "@playwright/test";

test("editorial font stays opt-in and responsive", async ({ page }) => {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);

    const heading = page.locator("#diagnostico h2");
    await expect(heading).toHaveClass(/tag08-editorial-heading/);
    const homeFonts = await heading.evaluate((element) => {
      const navigationItem = document.querySelector("#main-header nav a, #main-header nav button");
      return {
        editorialFamily: getComputedStyle(element).fontFamily,
        editorialLoaded: document.fonts.check("600 16px darkerGrotesque"),
        navigationFamily: navigationItem ? getComputedStyle(navigationItem).fontFamily : "",
        hasHorizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1
      };
    });
    expect(homeFonts.editorialFamily).toContain("darkerGrotesque");
    expect(homeFonts.editorialLoaded).toBe(true);
    expect(homeFonts.navigationFamily).toContain("manrope");
    expect(homeFonts.hasHorizontalOverflow).toBe(false);

    await page.goto("/pt/servicos/desenvolvimento-web", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);
    const webHeading = page.locator("h2").filter({ hasText: "Quando o site deixa de ajudar a marca a ser entendida" }).first();
    await expect(webHeading).toHaveClass(/tag08-editorial-heading/);
    await expect(webHeading).toBeVisible();
    const webFonts = await webHeading.evaluate((element) => ({
      editorialFamily: getComputedStyle(element).fontFamily,
      hasHorizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1
    }));
    expect(webFonts.editorialFamily).toContain("darkerGrotesque");
    expect(webFonts.hasHorizontalOverflow).toBe(false);
  }
});

test.describe("integridade de evidências na Home", () => {
  test("diagnóstico é qualitativo, interativo e responsivo", async ({ page }) => {
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/", { waitUntil: "domcontentloaded" });

      const diagram = page.getByTestId("diagnostic-diagram");
      await expect(diagram).toHaveCount(1);
      await expect(page.locator("#problema").getByTestId("diagnostic-diagram")).toHaveCount(1);
      const pillars = diagram.getByRole("button");
      await expect(pillars).toHaveCount(3);
      await diagram.evaluate((element) => element.scrollIntoView({ block: "center" }));
      await expect(diagram.getByText(/34\s*%|48\s*%|21\s*%|\u00cdndice m\u00e9dio/i)).toHaveCount(0);
      await expect(diagram.getByTestId("diagnostic-focus")).toContainText(/Posicionamento/);
      await expect(diagram.getByText(/Leitura qualitativa/)).toBeVisible();

      await pillars.nth(1).focus();
      await expect(pillars.nth(1)).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(pillars.nth(1)).toHaveAttribute("aria-pressed", "true");
      await expect(diagram).toHaveCount(1);
      await expect(diagram.getByTestId("diagnostic-focus")).toContainText(/Sincronia de canais/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBeTruthy();
    }
  });

  test("cases autorizados na Home usam gate próprio e não expõem selo de revisão", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.getByText("VERIFICADO // CO-PILOTO TAG08", { exact: true })).toHaveCount(0);

    const homeCases = page.locator('[data-testid="home-case-card"][data-evidence-key^="home-case/"]');
    await expect(homeCases).toHaveCount(14);
    await expect(homeCases.locator("img")).toHaveCount(2);
    await expect(homeCases.getByRole("img", { name: "Alugue por Temporada" })).toBeVisible();
    await expect(homeCases.getByRole("img", { name: "Luciana Gadelha" })).toBeVisible();
    await expect(page.locator('[data-testid="home-case-card"][data-evidence-key^="case-study/"]')).toHaveCount(0);
    await expect(homeCases.getByText(/Em investigação.*não publicado/)).toHaveCount(0);
  });

  test("cases form a keyboard-operable responsive carousel", async ({ page }) => {
    for (const width of [375, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/", { waitUntil: "domcontentloaded" });

      const carousel = page.getByRole("region", { name: "Cases da TAG08" });
      const previous = page.getByRole("button", { name: "Case anterior" });
      const next = page.getByRole("button", { name: "Pr\u00f3ximo case" });
      await expect(carousel).toHaveAttribute("aria-roledescription", "carrossel");
      await expect(carousel.locator("[data-testid='home-case-card']")).toHaveCount(14);
      await expect(previous).toBeDisabled();
      await expect(next).toBeEnabled();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBeTruthy();

      await next.focus();
      await page.keyboard.press("Enter");
      await expect.poll(() => carousel.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
      await expect(previous).toBeEnabled();

      await previous.focus();
      await page.keyboard.press("Enter");
      await expect.poll(() => carousel.evaluate((element) => element.scrollLeft)).toBe(0);
      await expect(previous).toBeDisabled();
    }
  });
});

test("atalhos móveis mantêm serviços e cases visíveis após a rolagem", async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.route("**/*", route =>
    new URL(route.request().url()).origin === new URL(baseURL!).origin
      ? route.continue() : route.abort()
  );
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);

  const expectSectionStart = async (id: string) => {
    // A section can cross the viewport during smooth scrolling and then move
    // out of view as earlier sections acquire their final height.
    await expect.poll(() => page.locator(id).evaluate(async section => {
      const top = section.getBoundingClientRect().top;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const end = section.getBoundingClientRect().top;
      return Math.abs(top - end) < 1 && end >= -1 && end < innerHeight / 3;
    })).toBe(true);
  };

  const selected = page.locator('#diagnostico [role="group"] > button[aria-pressed="true"]');
  const firstPhase = await selected.getAttribute("aria-label");
  const signals = page.locator("#diagnostico .tag08-diagnostic-signal");
  expect(await signals.count()).toBeGreaterThan(0);
  expect(await signals.evaluateAll(cards => cards.every(card => {
    const bounds = card.getBoundingClientRect();
    return bounds.left >= 0 && bounds.right <= innerWidth + 1;
  }))).toBe(true);

  await page.locator('#hero a[href="#servicos-principais"]').first().click();
  await expectSectionStart("#servicos-principais");
  await page.locator("#portfolio-marcas").evaluate(element => element.scrollIntoView({ block: "start" }));
  await expectSectionStart("#portfolio-marcas");
  await expect(selected).toHaveAttribute("aria-label", firstPhase!);
});
