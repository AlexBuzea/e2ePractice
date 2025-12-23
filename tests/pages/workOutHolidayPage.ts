import { Page } from "playwright";
import { expect } from "@playwright/test";
import workOutHolidayPage_content from "../content/workOutHolidayPage_contents";
import axeTest from "../accessibilityTestHelper";

class WorkOutHolidayPage {
  private readonly title: string;

  constructor() {
    this.title = `.govuk-fieldset__heading`;
  }

  async checkWorkOutHolidayPage(page: Page, workoutOrCalculate: string): Promise<void> {
    // Check elements of the page
    await Promise.all([
      expect(page.locator(this.title)).toContainText(`Do you want to ${workoutOrCalculate} holiday:`),
      expect(page.locator(`label[for="response-0"]`)).toContainText(
        workOutHolidayPage_content.rBoxText1
      ),
      expect(page.locator(`label[for="response-1"]`)).toContainText(
        workOutHolidayPage_content.rBoxText2
      ),
      expect(page.locator(`label[for="response-2"]`)).toContainText(
        workOutHolidayPage_content.rBoxText3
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

export default WorkOutHolidayPage;

