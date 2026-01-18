import LoginPage from './LoginPage.js';
import DashboardPage from './DashboardPage.js';


class POManager {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
  }
    
  async getLoginPage() {
    return this.loginPage;
  }

  async getDashboardPage() {
    return this.dashboardPage;
  }
}

module.exports = POManager;