import { expect, test } from "@playwright/test";
import { bootstrap, uiLogin } from "./helpers";

test("the members settings page loads for a workspace owner", async ({ page, request }) => {
  const session = await bootstrap(request, "Settings workspace");
  await uiLogin(page, session.email);

  await page.goto(`/app/${session.orgId}/settings?tab=members`);

  const panel = page.getByRole("tabpanel");
  await expect(page.getByText("This screen did not load")).toHaveCount(0);
  await expect(panel.getByText("Everyone with access to this organization.")).toBeVisible();
  await expect(panel.getByText(session.email)).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(panel.getByText("Everyone with access to this organization.")).toBeVisible();
  await expect(panel.getByText(session.email)).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)
  ).toBe(true);
});
