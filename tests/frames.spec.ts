import { test, expect } from "../fixtures/test-fixtures";
import { createFramesPage } from "../pages/frames.page";

test.describe("Frames and iFrames Tests", () => {
  test("Verify heading inside frame one", async ({ page }) => {
    const framesPage = createFramesPage(page);

    await framesPage.navigateToFramesPage();

    await expect(framesPage.frameOneHeading).toHaveText(
      "This is a sample page",
    );
  });

  test("Read heading text from frame one", async ({ page }) => {
    const framesPage = createFramesPage(page);

    await framesPage.navigateToFramesPage();

    const heading = await framesPage.getFrameOneHeading();

    expect(heading).toBe("This is a sample page");
  });
});
