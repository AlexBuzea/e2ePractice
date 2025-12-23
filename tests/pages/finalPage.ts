import { Page } from "playwright";
import { expect } from "@playwright/test";
import finalPage_content from "../content/finalPage_content";
import axeTest from "../accessibilityTestHelper";

class FinalPage {
  private readonly title: string;
  private readonly summary: string;

  constructor() {
    this.title = `.govuk-heading-xl`;
    this.summary = `.gem-c-govspeak`;
  }

  async checkFinalPageContent(page: Page): Promise<void> {
    // Check elements of the page
    await Promise.all([
      expect(page.locator(this.title)).toContainText(finalPage_content.pageTitle),
      expect(page.locator(this.summary)).toContainText(finalPage_content.pText1),
      
    ]);
    await axeTest(page);
  }

  async checkAmountEntitlement(page: Page, expectedEntitlement: string): Promise<void> {
    expect(page.locator(this.summary)).toContainText(expectedEntitlement);
  }
}

export default FinalPage;

