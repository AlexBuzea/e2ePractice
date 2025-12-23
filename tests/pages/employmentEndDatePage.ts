import { Page } from "playwright";
import { expect } from "@playwright/test";
import axeTest from "../accessibilityTestHelper";

class EmploymentEndDatePage {
  private readonly inputField: string;

  constructor() {
    this.inputField = `#response`;
  }

  async checkEmploymentEndDatePage(page: Page): Promise<void> {
    // Check elements of the page
    await Promise.all([
      expect(page.locator(".govuk-fieldset__heading")).toContainText("What was the employment end date?"),
    ]);
    await axeTest(page);
  }

  async fillInput(page: Page, boxNo: string, value: string): Promise<void> {
    await page.locator(`${this.inputField}-${boxNo}`).fill(value);
  }

  async continueOn(page: Page): Promise<void> {
    // Click the continue button
    await page.getByRole("button", { name: "Continue" }).click();
  }
}

export default EmploymentEndDatePage;

