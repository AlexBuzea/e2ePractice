import { Page } from "playwright";
import { expect } from "@playwright/test";
import axeTest from "../accessibilityTestHelper";

class ShiftsPerShiftPatternPage {
  private readonly inputField: string;

  constructor() {
    this.inputField = `#response`;
  }

  async checkShiftsPerShiftPatternPage(page: Page): Promise<void> {
    // Check elements of the page
    await Promise.all([
      expect(page.locator(".govuk-label-wrapper")).toContainText("How many shifts will be worked per shift pattern?"),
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

export default ShiftsPerShiftPatternPage;

