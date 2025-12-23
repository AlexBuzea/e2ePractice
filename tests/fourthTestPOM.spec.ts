import { test } from '@playwright/test';
import LandingPage from '../tests/pages/landingPage';
import IrregularHoursPage from './pages/irregularHoursPage';
import HolidayEntitlementBasedOnPage from './pages/holidayEntitlementBasedOnPage';
import WorkOutHolidayPage from './pages/workOutHolidayPage';
import DaysWorkedPerWeekPage from './pages/daysWorkedPerWeekPage';
import FinalPage from './pages/finalPage';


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

    // Select 'annualised hours' for holiday entitlement basis
    const holidayEntitlementBasedOnPage: HolidayEntitlementBasedOnPage = new HolidayEntitlementBasedOnPage();
    await holidayEntitlementBasedOnPage.checkHolidayEntitlementBasedOnPage(page);
    await holidayEntitlementBasedOnPage.clickCheckbox(page, 2);
    await holidayEntitlementBasedOnPage.continueOn(page);

    // Select 'for a full leave year' on work out holiday page
    const workOutHolidayPage: WorkOutHolidayPage = new WorkOutHolidayPage();
    await workOutHolidayPage.checkWorkOutHolidayPage(page, "work out");
    await workOutHolidayPage.clickCheckbox(page, 0);
    await workOutHolidayPage.continueOn(page);

    // Check entitlement based on days worked per week is 5.6 weeks
    const finalPage: FinalPage = new FinalPage();
    await finalPage.checkAmountEntitlement(page, "5.6 weeks");
    await finalPage.checkFinalPageContent(page);
});



