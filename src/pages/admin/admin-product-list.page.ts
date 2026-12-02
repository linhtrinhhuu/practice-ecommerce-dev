import { expect, Locator, Page } from "@playwright/test";
import { AdminBasePage } from "./admin-base.page";
import { AdminNewProductPage } from "./admin-new-product.page";
import { parsePriceToNumber } from '../../utils/helpers';
import { ENV } from "../../config/env";

export class AdminProductListPage extends AdminBasePage {
    productListURL: string;
    addNewProductButton: Locator;
    bulkActionCombobox: Locator;
    applyActionsButton: Locator;
    trashTabLink: Locator;

    constructor(page: Page) {
        super(page);
        this.productListURL = `${ENV.BASE_URL}/wp-admin/edit.php?post_type=product`;
        this.addNewProductButton = page.locator('#wpbody').getByRole('link', { name: 'Add new product' });
        this.bulkActionCombobox = page.getByRole('combobox', { name: 'Select bulk action' }).first();
        this.applyActionsButton = page.getByRole('button', { name: 'Apply' }).first();
        this.trashTabLink = page.getByRole('link', { name: 'Trash' }).first();
    }

    async go() {
        await this.page.goto(this.productListURL);
    }

    async clickAddNewProductButton(): Promise<AdminNewProductPage> {
        await this.addNewProductButton.click();

        return new AdminNewProductPage(this.page);
    }

    async getProductCheckboxIDLocator(productID: string) {
        const productCheckboxID = `#cb-select-${productID}`;
        const productCheckboxIDLocator = this.page.locator(productCheckboxID);
        return productCheckboxIDLocator;
    }

    async selectProductCheckbox(productID: string) {
        const productCheckboxIDLocator = await this.getProductCheckboxIDLocator(productID);
        await productCheckboxIDLocator.check();
    }

    async selectMoveToTrash() {
        await this.bulkActionCombobox.selectOption('Move to Trash');
    }

    async clickApplyAction() {
        await this.applyActionsButton.click();
    }

    async verifyProductMovedToTrash(productID: string) {
        // Refresh page and check product đó ko hiện trên trang 
        await this.page.reload();
        const productCheckboxIDLocator = await this.getProductCheckboxIDLocator(productID);
        await expect(productCheckboxIDLocator).not.toBeVisible();

        // Sang Trash tab và check review đã xóa ở trên tab này
        await this.trashTabLink.click();
        await expect(productCheckboxIDLocator).toBeVisible();
    }

    async deleteProductByID(productID: string) {
        await this.go();
        await this.selectProductCheckbox(productID);
        await this.selectMoveToTrash();
        await this.clickApplyAction();

        await this.verifyProductMovedToTrash(productID);
    }

    async getProductRowLocator(productID: string) {
        const productRowLocator = this.page.locator(`tr#post-${productID}`);
        return productRowLocator;
    }

    async verifyCreatedProductIsVisible(productID: string) {
        const productRowLocator = await this.getProductRowLocator(productID);
        await expect(productRowLocator).toBeVisible();
    }

    async verifyProductNameByProductID(productID: string, expectedProductName: string) {
        const productNameLocator = (await this.getProductRowLocator(productID)).locator('.row-title');
        const productNameText = await productNameLocator.innerText();
        await expect(productNameText).toBe(expectedProductName);
    }

    async verifyRegularPriceByProductID(productID: string, expectedRegularPrice: number) {
        // regular price have 2 displaying cases
        const regularPriceLocator = (await this.getProductRowLocator(productID)).locator('td.price del .woocommerce-Price-amount').or((await this.getProductRowLocator(productID)).locator('td.price > .woocommerce-Price-amount'));
        const regularPriceNum = await parsePriceToNumber((await regularPriceLocator.textContent())!);
        await expect(regularPriceNum).toBe(expectedRegularPrice);
    }

    async verifySalePriceByProductID(productID: string, expectedSalePrice: number) {
        const salePriceLocator = (await this.getProductRowLocator(productID)).locator('ins .woocommerce-Price-amount');
        const salePriceNum = await parsePriceToNumber((await salePriceLocator.textContent())!);
        await expect(salePriceNum).toBe(expectedSalePrice);
    }

    async verifyProductStatusIsPublished(productID: string) {
        const productStatusLocator = (await this.getProductRowLocator(productID)).locator('td.date');
        await expect(productStatusLocator).toContainText('Published');
    }

    async verifyCreatedProduct(productID: string, expectedproductName: string, expectedRegularPrice: number, expectedSalePrice: number) {
        // Verify product visible bằng product id tương ứng
        await this.verifyCreatedProductIsVisible(productID);

        // Verify product name
        await this.verifyProductNameByProductID(productID, expectedproductName)

        // Verify regular price
        await this.verifyRegularPriceByProductID(productID, expectedRegularPrice)

        // Verify sale price
        await this.verifySalePriceByProductID(productID, expectedSalePrice)

        // Verify product status is published
        await this.verifyProductStatusIsPublished(productID);
    }

}