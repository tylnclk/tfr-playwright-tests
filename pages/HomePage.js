export class HomePage {
    constructor(page) {
        this.page = page;
        this.header = page.getByRole('banner');
        this.searchInput = page.getByRole('textbox', { name: 'Search' });
        this.deliveryStartInput = page.getByRole('textbox').filter({ hasText: 'Delivery Start' }).getByRole('textbox');
        this.deliveryEndInput = page.getByRole('textbox').filter({ hasText: 'Delivery End' }).getByRole('textbox');
        this.openCalendar = page.locator('.flatpickr-calendar.open');
        this.tableRows = page.getByRole('row');
        this.orderCounter = page.getByText(/Showing/);
        this.noDataMessage = page.getByText('No data available');
    }

    async goto(query = '') {
        await this.page.goto(`/panel/${query}`);
    }

    userName(displayName) {
        return this.header.getByText(displayName, { exact: true });
    }

    userRole(role) {
        return this.header.getByText(role, { exact: true });
    }

    async pickDate(input, dateLabel) {
        await input.click();
        await this.openCalendar.getByLabel(dateLabel).click();
    }

    async filterByDeliveryDates(start, end) {
        await this.pickDate(this.deliveryStartInput, start);
        await this.pickDate(this.deliveryEndInput, end);
    }

    async searchOrder(text) {
        await this.searchInput.fill(text);
    }

    orderRow(orderName) {
        return this.tableRows.filter({ hasText: orderName });
    }
}
