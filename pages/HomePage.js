export class HomePage {
    constructor(page) {
        this.page = page;
        this.userName = page.getByRole('banner').getByText('TESTCASE INTERVIEW');
        this.userRole = page.getByRole('banner').getByText('Restaurant');
    }
}