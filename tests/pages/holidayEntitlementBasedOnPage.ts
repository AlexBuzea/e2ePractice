import { Page } from "playwright";
import { expect } from "@playwright/test";
import holidayEntitlementPage_content from "../content/holidayEntitlementBasedOnPage_content";
import axeTest from "../accessibilityTestHelper";

class HolidayEntitlementBasedOnPage {
  private readonly title: string;
  private readonly text: string;

  constructor() {
    this.title = `.govuk-fieldset__heading`;
    this.text = `.gem-c-hint`;
  }

  async checkHolidayEntitlementBasedOnPage(page: Page): Promise<void> {
    // Check elements of the page
    await Promise.all([
      expect(page.locator(this.title)).toContainText(holidayEntitlementPage_content.pageTitle),
      expect(page.locator(this.text)).toContainText(holidayEntitlementPage_content.pText1),
      expect(page.locator(`label[for="response-0"]`)).toContainText(
        holidayEntitlementPage_content.rBoxText1
      ),
      expect(page.locator(`label[for="response-1"]`)).toContainText(
        holidayEntitlementPage_content.rBoxText2
      ),
    ]);
    await axeTest(page);
  }

  async clickCheckbox(page: Page, checkboxNumber: number): Promise<void> {
    await page.click(`label[for="response-${checkboxNumber}"]`);
  }

  async continueOn(page: Page): Promise<void> {
    // Click the continue button
    await page.getByRole("button", { name: "Continue" }).click();
  }
}

export default HolidayEntitlementBasedOnPage;

