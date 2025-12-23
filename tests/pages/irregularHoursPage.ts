import { Page } from "playwright";
import { expect } from "@playwright/test";
import irregularHoursPage_content from "../content/irregularHoursPage_content";
import axeTest from "../accessibilityTestHelper";

class IrregularHoursPage {
  private readonly title: string;
  private readonly text: string;

  constructor() {
    this.title = `.govuk-fieldset__heading`;
    this.text = `.gem-c-hint`;
  }

  async checkIrregularHoursPage(page: Page): Promise<void> {

    // Check elements of the page
    await Promise.all([
      expect(page.locator(this.title)).toContainText(irregularHoursPage_content.pageTitle),
      expect(page.locator(this.text)).toContainText(irregularHoursPage_content.pText1),
      expect(page.locator(`label[for="response-0"]`)).toContainText(
        irregularHoursPage_content.rBoxText1
      ),
      expect(page.locator(`label[for="response-1"]`)).toContainText(
        irregularHoursPage_content.rBoxText2
      ),
    ]);
    await axeTest(page);
  }

  async clickCheckbox(page: Page, checkboxNumber: number): Promise<void> {
    await page.click(`label[for="response-${checkboxNumber}"]`);
  }

  async checkErrorMessage(page: Page): Promise<void> {
    const errorMessage = page.locator('.govuk-error-summary__body');
    await expect(errorMessage).toContainText(irregularHoursPage_content.errorMessage1);
  }

  async continueOn(page: Page): Promise<void> {
    // Click the continue button
    await page.getByRole("button", { name: "Continue" }).click();
  }
}

export default IrregularHoursPage;
