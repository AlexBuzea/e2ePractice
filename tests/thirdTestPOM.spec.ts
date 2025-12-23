import { test } from '@playwright/test';
import LandingPage from '../tests/pages/landingPage';
import IrregularHoursPage from './pages/irregularHoursPage';
import HolidayEntitlementBasedOnPage from './pages/holidayEntitlementBasedOnPage';
import WorkOutHolidayPage from './pages/workOutHolidayPage';
import DaysWorkedPerWeekPage from './pages/daysWorkedPerWeekPage';
import FinalPage from './pages/finalPage';

test(`Page object model unhappy path for second test`, async ({ page }): Promise<void> => {
    const landingPage: LandingPage = new LandingPage();
    await landingPage.checkPageLoads(page);
    await landingPage.continueOn(page);

    const irregularHoursPage: IrregularHoursPage = new IrregularHoursPage();
    await irregularHoursPage.checkIrregularHoursPage(page);
    await irregularHoursPage.continueOn(page);
    await irregularHoursPage.checkErrorMessage(page);
});

test(`Page object model happy path for second test`, async ({ page }): Promise<void> => {
    const landingPage: LandingPage = new LandingPage();
    await landingPage.checkPageLoads(page);
    await landingPage.continueOn(page);

    const irregularHoursPage: IrregularHoursPage = new IrregularHoursPage();
    await irregularHoursPage.checkIrregularHoursPage(page);
    await irregularHoursPage.clickCheckbox(page, 1);
    await irregularHoursPage.continueOn(page);

    const holidayEntitlementBasedOnPage: HolidayEntitlementBasedOnPage = new HolidayEntitlementBasedOnPage();
    await holidayEntitlementBasedOnPage.checkHolidayEntitlementBasedOnPage(page);
    await holidayEntitlementBasedOnPage.clickCheckbox(page, 0);
    await holidayEntitlementBasedOnPage.continueOn(page);

    const workOutHolidayPage: WorkOutHolidayPage = new WorkOutHolidayPage();
    await workOutHolidayPage.checkWorkOutHolidayPage(page, "work out");
    await workOutHolidayPage.clickCheckbox(page, 0);
    await workOutHolidayPage.continueOn(page);

    const daysWorkedPerWeekPage: DaysWorkedPerWeekPage = new DaysWorkedPerWeekPage();
    await daysWorkedPerWeekPage.checkDaysWorkedPerWeekPage(page);
    await daysWorkedPerWeekPage.fillInput(page, "5");
    await daysWorkedPerWeekPage.continueOn(page);

    const finalPage: FinalPage = new FinalPage();
    await finalPage.checkAmountEntitlement(page, "28 days");
    await finalPage.checkFinalPageContent(page);
});



