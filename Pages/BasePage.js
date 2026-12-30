
import { HeaderComponent } from '../Component/navbar.js';


export class BasePage {
    constructor(page) {
        this.page = page;
        this.header = new HeaderComponent(page);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }
}
