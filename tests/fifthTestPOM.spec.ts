import { test } from '@playwright/test';
import LandingPage from '../tests/pages/landingPage';
import IrregularHoursPage from './pages/irregularHoursPage';
import HolidayEntitlementBasedOnPage from './pages/holidayEntitlementBasedOnPage';
import WorkOutHolidayPage from './pages/workOutHolidayPage';
import FinalPage from './pages/finalPage';
import EmploymentStartDatePage from './pages/employmentStartDatePage';
import EmploymentEndDatePage from './pages/employmentEndDatePage';
import HoursEachShiftPage from './pages/hoursEachShiftPage';
import ShiftsPerShiftPatternPage from './pages/shiftsPerShiftPatternPage';
import DaysPerShiftPatternPage from './pages/daysPerShiftPatternPage';



test(`Annualised hours holiday entitlement`, async ({ page }): Promise<void> => {
    // Navigate to landing page and start the test
    const landingPage: LandingPage = new LandingPage();
    await landingPage.checkPageLoads(page);
    await landingPage.continueOn(page);

    // Select 'no' for irregular hours
    const irregularHoursPage: IrregularHoursPage = new IrregularHoursPage();
    await irregularHoursPage.checkIrregularHoursPage(page);
    await irregularHoursPage.clickCheckbox(page, 1);
    await irregularHoursPage.continueOn(page);

    // Select 'shifts' hours for holiday entitlement basis
    const holidayEntitlementBasedOnPage: HolidayEntitlementBasedOnPage = new HolidayEntitlementBasedOnPage();
    await holidayEntitlementBasedOnPage.checkHolidayEntitlementBasedOnPage(page);
    await holidayEntitlementBasedOnPage.clickCheckbox(page, 4);
    await holidayEntitlementBasedOnPage.continueOn(page);

    // Select for 'for someone starting and leaving part way through a leave year' on work out holiday page
    const workOutHolidayPage: WorkOutHolidayPage = new WorkOutHolidayPage();
    await workOutHolidayPage.checkWorkOutHolidayPage(page, "calculate the");
    await workOutHolidayPage.clickCheckbox(page, 3);
    await workOutHolidayPage.continueOn(page);

    // Enter employment start date 01/04/2025
    const employmentStartDatePage: EmploymentStartDatePage = new EmploymentStartDatePage();
    await employmentStartDatePage.checkEmploymentStartDatePage(page);
    await employmentStartDatePage.fillInput(page, "0", "01");
    await employmentStartDatePage.fillInput(page, "1", "04");
    await employmentStartDatePage.fillInput(page, "2", "2025");
    await employmentStartDatePage.continueOn(page);

    // Enter employment end date 01/01/2026
    const employmentEndDatePage: EmploymentEndDatePage = new EmploymentEndDatePage();
    await employmentEndDatePage.checkEmploymentEndDatePage(page);
    await employmentEndDatePage.fillInput(page, "0", "01");
    await employmentEndDatePage.fillInput(page, "1", "01");
    await employmentEndDatePage.fillInput(page, "2", "2026");
    await employmentEndDatePage.continueOn(page);

    // Fill in hours each shift as 7.5 hours
    const hoursEachShiftPage: HoursEachShiftPage = new HoursEachShiftPage();
    await hoursEachShiftPage.checkHoursEachShiftPage(page);
    await hoursEachShiftPage.fillInput(page, "7.5");
    await hoursEachShiftPage.continueOn(page);

    // Fill in shifts per shift pattern as 5 shifts
    const shiftsPerShiftPatternPage: ShiftsPerShiftPatternPage = new ShiftsPerShiftPatternPage();
    await shiftsPerShiftPatternPage.checkShiftsPerShiftPatternPage(page);
    await shiftsPerShiftPatternPage.fillInput(page, "5");
    await shiftsPerShiftPatternPage.continueOn(page);

    // Fill in days per shift pattern as 7 days
    const daysPerShiftPatternPage: DaysPerShiftPatternPage = new DaysPerShiftPatternPage();
    await daysPerShiftPatternPage.checkHoursEachShiftPage(page);
    await daysPerShiftPatternPage.fillInput(page, "7");
    await daysPerShiftPatternPage.continueOn(page);

    // Check entitlement based on days worked per week is 21.18 shifts
    const finalPage: FinalPage = new FinalPage();
    await finalPage.checkAmountEntitlement(page, "21.18 shifts");
    await finalPage.checkFinalPageContent(page);
});



