import { adminNewProductData } from '../src/data/admin-new-product.data';
import { test } from '../src/fixtures/admin/admin-new-product.fixture';

test.describe('Verify Add New Product', async () => {
    test('ADMIN_PRODUCT_001: Verify UI trang tạo sản phẩm', async ({ adminNewProductPage }) => {
        await test.step('Step 1: Verify các khối trên New Product page hiển thị đúng', async () => {
            await adminNewProductPage.verifyBlocksDisplayed();
        });

        await test.step('Step 2: Verify collapsible của các khối', async () => {
            await adminNewProductPage.verifyCollapsibleBlocks();
        });

        await test.step('Step 3: Verify visibility và enability của các fields quan trọng', async () => {
            // Product name textbox
            await adminNewProductPage.verifyProductNameTextboxVisibleAndEnabled();

            // Product description textarea
            await adminNewProductPage.verifyProductDescTextareaVisibleAndEnabled();

            // Product data have 4 options: Simple product, Grouped product, External/Affiliate product, Variable product
            await adminNewProductPage.verifyProductDataOptionsVisibleAndEnabled();
        });

        await test.step('Step 4: Verify visibility và enability các fields của từng loại Product Data', async () => {
            // Simple product
            await adminNewProductPage.verifySimpleProductFields();

            // Grouped product
            await adminNewProductPage.verifyGroupedProductFields();

            // Affiliate product
            await adminNewProductPage.verifyAffiliateProductFields();

            // Variable product
            await adminNewProductPage.verifyVariableProductFields();
        });
    });

    test('ADMIN_PRODUCT_002: Verify tạo và hiển thị thành công sản phẩm', async ({ adminNewProductPage, productContext, adminProductListPage }) => {
        const data = adminNewProductData.ADMIN_PRODUCT_002;

        await test.step('Step 1: Tạo sản phẩm', async () => {
            await adminNewProductPage.createNewProduct(data.productName, data.productDescription, data.productType, data.regularPrice, data.salePrice, data.isVirtual);
        });

        await test.step('Step 2: Verify sản phẩm đã được tạo thành công', async () => {
            await adminNewProductPage.verifyProductCreated();
            const productID = await adminNewProductPage.getProductID();
            if (productID) {
                productContext.productID = productID;
            }
        });

        await test.step('Step 3: Verify sản phẩm trên giao diện người dùng', async () => {
            const productPage = await adminNewProductPage.clickViewProductLink();
            await productPage.verifyCreatedProduct(data.productName, data.productDescription, data.regularPrice, data.salePrice);
        });

        await test.step('Step 4: Verify sản phẩm hiển thị ở trang admin product list', async () => {
            await adminProductListPage.go();
            await adminProductListPage.verifyCreatedProduct(productContext.productID, data.productName, data.regularPrice, data.salePrice);
        });
    });
});