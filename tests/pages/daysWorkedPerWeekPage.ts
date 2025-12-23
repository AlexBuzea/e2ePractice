import { Page } from "playwright";
import { expect } from "@playwright/test";
import daysWorkedPerWeekPage_content from "../content/daysWorkedPerWeekPage_content";
import axeTest from "../accessibilityTestHelper";

class DaysWorkedPerWeekPage {
  private readonly title: string;
  private readonly text: string;
  private readonly inputField: string;

  constructor() {
    this.title = `.govuk-label-wrapper`;
    this.text = `.gem-c-hint`;
    this.inputField = `#response`;
  }

  async checkDaysWorkedPerWeekPage(page: Page): Promise<void> {
    // Check elements of the page
    await Promise.all([
      expect(page.locator(this.title)).toContainText(daysWorkedPerWeekPage_content.pageTitle),
      expect(page.locator(this.text)).toContainText(daysWorkedPerWeekPage_content.pText1),
    ]);
    await axeTest(page);
  }

  async fillInput(page: Page, value: string): Promise<void> {
    await page.locator(this.inputField).fill(value);
  }

  async continueOn(page: Page): Promise<void> {
    // Click the continue button
    await page.getByRole("button", { name: "Continue" }).click();
  }
}

export default DaysWorkedPerWeekPage;

