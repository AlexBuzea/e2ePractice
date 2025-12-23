import { Page } from "playwright";
import { expect } from "@playwright/test";
import finalPage_content from "../content/finalPage_content";
import axeTest from "../accessibilityTestHelper";

class FinalPage {
  private readonly title: string;
  private readonly summary: string;

  constructor() {
    this.title = `.govuk-heading-xl`;
    this.summary = `.summary`;
  }

  async checkFinalPage(page: Page): Promise<void> {
    // Check elements of the page
    await Promise.all([
      expect(page.locator(this.title)).toContainText(finalPage_content.pageTitle),
      expect(page.locator(this.summary)).toHaveText(finalPage_content.pText1),
      expect(page.locator('ul > li')).toContainText([finalPage_content.liText1, finalPage_content.liText2])
      
    ]);
    await axeTest(page);
  }
}

export default FinalPage;

