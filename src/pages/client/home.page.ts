import { expect, Locator, Page } from "@playwright/test";
import { ClientBasePage } from "./client-base.page";
import { ENV } from "../../config/env";

export class HomePage extends ClientBasePage {
    homeURL: string;

    constructor(page: Page) {
        super(page);
        this.homeURL = `${ENV.BASE_URL}`;
    }

    async go() {
        await this.page.goto(this.homeURL);
    }

    async verifyTitlePageHave(title: string | RegExp) {
        await expect(this.page).toHaveTitle(title);
    }
}