import { test, expect } from '../fixtures/pageFixtures.js';
import { helloWorldOrder, missingOrderName, emptyCounterText } from '../test-data/orders.js';
import { restaurantUser } from '../test-data/users.js';

test('finds the order by delivery date and order name', async ({ loginPage, homePage }) => {
    await loginPage.goto();
    await loginPage.login(process.env.TFR_USERNAME, process.env.TFR_PASSWORD);
    await expect(homePage.userName(restaurantUser.displayName)).toBeVisible();

    await homePage.filterByDeliveryDates(helloWorldOrder.deliveryDateLabel, helloWorldOrder.deliveryDateLabel);
    await homePage.searchOrder(helloWorldOrder.name);

    const orderRow = homePage.orderRow(helloWorldOrder.name);
    await expect(orderRow).toBeVisible();
    await expect(orderRow).toContainText(helloWorldOrder.deliveryDateInTable);
    await expect(homePage.orderCounter).toHaveText(helloWorldOrder.counterText);
});

test('shows no orders when the order name does not exist', async ({ loginPage, homePage }) => {
    await loginPage.goto();
    await loginPage.login(process.env.TFR_USERNAME, process.env.TFR_PASSWORD);
    await expect(homePage.userName(restaurantUser.displayName)).toBeVisible();

    await homePage.filterByDeliveryDates(helloWorldOrder.deliveryDateLabel, helloWorldOrder.deliveryDateLabel);
    await expect(homePage.orderRow(helloWorldOrder.name)).toBeVisible();

    await homePage.searchOrder(missingOrderName);

    await expect(homePage.noDataMessage).toBeVisible();
    await expect(homePage.orderRow(helloWorldOrder.name)).toBeHidden();
    await expect(homePage.orderCounter).toHaveText(emptyCounterText);
});
