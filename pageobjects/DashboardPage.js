
class DashboardPage {
  constructor(page) {
    this.page = page;
    this.homeTab = page.getByRole('button', { name: 'HOME' })
    this.logoutButton = page.getByText('Sign Out');
  }


  async isHomeTabVisible() {
    return await this.homeTab.isVisible();
  }

  async logout() {
    await this.logoutButton.click();
  }
}

module.exports = DashboardPage;