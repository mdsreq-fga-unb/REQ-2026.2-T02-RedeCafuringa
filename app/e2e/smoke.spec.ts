import { expect, test } from "@playwright/test";

test("a página inicial abre em Explorar", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL(/#\/explorar$/);
    await expect(page.getByRole("main")).toBeVisible();
});
