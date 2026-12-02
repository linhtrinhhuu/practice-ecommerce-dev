import { test as base } from '@playwright/test';
import { AdminNewProductPage } from '../../pages/admin/admin-new-product.page';
import { AdminLoginPage } from '../../pages/admin/admin-login.page';
import { ENV } from '../../config/env';
import { AdminDashboardPage } from '../../pages/admin/admin-dashboard.page';
import { AdminProductListPage } from '../../pages/admin/admin-product-list.page';

type AdminNewProductFixtures = {
    adminNewProductPage: AdminNewProductPage;
    adminProductListPage: AdminProductListPage;
    productContext: { productID: string };
};

export const test = base.extend<AdminNewProductFixtures>({
    productContext: async ({ }, use) => {
        const context = { productID: '' };
        await use(context);
    },

    adminNewProductPage: async ({ page, productContext, adminProductListPage }, use) => {
        // Setup
        const adminLoginPage = new AdminLoginPage(page);
        let adminDashboardPage: AdminDashboardPage;
        let adminNewProductPage: AdminNewProductPage;

        await test.step('Setup 1: Đăng nhập vào trang quản trị', async () => {
            adminDashboardPage = await adminLoginPage.loginAdmin(ENV.ADMIN_USER, ENV.ADMIN_PASS);
        });

        await test.step("Setup 2: Navigate đến Product page và click 'Add new product' button", async () => {
            await adminDashboardPage.clickProductMenu();
            adminNewProductPage = await adminProductListPage.clickAddNewProductButton();
        });

        // Test run
        await use(adminNewProductPage!);

        // Teardown
        // Xóa sản phẩm nếu có product ID
        if (!productContext.productID || productContext.productID === '') {
            return;
        }

        await adminProductListPage.deleteProductByID(productContext.productID);
    },

    adminProductListPage: async ({ page }, use) => {
        await use(new AdminProductListPage(page))
    }
})