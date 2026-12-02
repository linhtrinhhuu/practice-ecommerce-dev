import { expect, Locator, Page } from "@playwright/test";
import { AdminBasePage } from "./admin-base.page";
import { adminNewProductData } from "../../data/admin-new-product.data"
import { ProductPage } from "../client/product.page";

export class AdminNewProductPage extends AdminBasePage {
    productMessageLabel: Locator;
    viewProductLink: Locator;
    productNameBlock: Locator;
    productNameTextbox: Locator;

    productDescriptionBlock: Locator;
    productDescriptionHeader: Locator;
    productDescriptionIframe: Locator;
    productDescriptionTextarea: Locator;

    productDataBlock: Locator;
    productDataHeader: Locator;
    productDataShowHideButton: Locator;
    productDataBody: Locator;
    productDataTypeSelection: Locator;
    virtualCheckbox: Locator;
    downloadableCheckbox: Locator;

    // Product Data Tabs
    generalTab: Locator;
    inventoryTab: Locator;
    shippingTab: Locator;
    linkedProductsTab: Locator;
    attributesTab: Locator;
    variationsTab: Locator;
    advancedTab: Locator;

    // General tab fields 
    productURLTextbox: Locator;
    buttonTextTextbox: Locator;
    regularPriceTextbox: Locator;
    salePriceTextbox: Locator;
    scheduleLink: Locator;
    salePriceDateFromTextbox: Locator;
    salePriceDateToTextbox: Locator;
    cancelLink: Locator;

    // Inventory Tab fields
    skuTextbox: Locator;
    globalUniquesIDTextbox: Locator; // GTIN, UPC, EAN, or ISBN
    stockManagementCheckbox: Locator;
    inStockStatusRadioBtn: Locator;
    outOfStockStatusRadioBtn: Locator;
    onBackorderRadioBtn: Locator;
    soldIndividuallyChecbox: Locator;

    // Shipping Tab fields
    shippingWeightTextbox: Locator;
    shippingDimensionsLengthTextbox: Locator;
    shippingDimensionsWidthTextbox: Locator;
    shippingDimensionsHeightTextbox: Locator;
    shippingClassSelection: Locator;

    // Linked Products Tab fields
    groupedProductTextbox: Locator;
    upsellsTextbox: Locator;
    crossSellsTextbox: Locator;

    // Attributes Tab fields
    attributeAddNewButton: Locator;
    attributeAddGlobalSelection: Locator;
    attributeFirstExpandLink: Locator;
    attributeFirstCloseLink: Locator;
    attributeRemoveLink: Locator;
    attributeDragDropButton: Locator;
    attributeToggleButton: Locator;
    attributeNameTextbox: Locator;
    attributeValueTextarea: Locator;
    attributeVisibleOnProductPageCheckbox: Locator;
    attributeUsedVariationsCheckbox: Locator;
    saveAttributeButton: Locator;
    attributeLastExpandLink: Locator;
    attributeLastCloseLink: Locator;

    // Variations Tab fields
    noVariationsMsg: Locator;

    // Advanced Tab fields
    advancedPurchaseNoteTextbox: Locator;
    advancedMenuOrderTextbox: Locator;
    advancedEnableReviewsCheckbox: Locator;
    advancedAvailablePOSCheckbox: Locator;

    productShortDescBlock: Locator;
    productShortDescHeader: Locator;
    productShortDescShowHideButton: Locator;
    productShortDescBody: Locator;

    publishBlock: Locator;
    publishHeader: Locator;
    publishShowHideButton: Locator;
    publishBody: Locator;
    saveDraftButton: Locator;
    postStatusLabel: Locator;
    publishButton: Locator;

    productImageBlock: Locator;
    productImageHeader: Locator;
    productImageShowHideButton: Locator;
    productImageBody: Locator;

    productGalleryBlock: Locator;
    productGalleryHeader: Locator;
    productGalleryShowHideButton: Locator;
    productGalleryBody: Locator;

    productCategoriesBlock: Locator;
    productCategoriesHeader: Locator;
    productCategoriesShowHideButton: Locator;
    productCategoriesBody: Locator;

    productTagsBlock: Locator;
    productTagsHeader: Locator;
    productTagsShowHideButton: Locator;
    productTagsBody: Locator;

    productBrandsBlock: Locator;
    productBrandsHeader: Locator;
    productBrandsShowHideButton: Locator;
    productBrandsBody: Locator;

    constructor(page: Page) {
        super(page);
        this.productMessageLabel = page.locator('#message.notice-success');
        this.viewProductLink = this.productMessageLabel.getByRole('link', { name: 'View Product' });
        this.productNameBlock = page.locator('#titlediv');
        this.productNameTextbox = this.productNameBlock.getByRole('textbox', { name: 'Product name' });

        this.productDescriptionBlock = page.locator('#postdivrich');
        this.productDescriptionHeader = this.productDescriptionBlock.getByRole('heading', { name: 'Product description', level: 2 });
        this.productDescriptionIframe = this.productDescriptionBlock.locator('#content_ifr');
        this.productDescriptionTextarea = this.productDescriptionBlock.frameLocator('#content_ifr').locator('.mce-content-body');

        this.productDataBlock = page.locator('#woocommerce-product-data');
        this.productDataHeader = this.productDataBlock.getByRole('heading', { name: 'Product data', level: 2 });
        this.productDataShowHideButton = this.productDataBlock.getByRole('button', { name: 'Show or hide panel' });
        this.productDataBody = this.productDataBlock.locator('.inside');
        this.productDataTypeSelection = this.productDataBlock.locator('#product-type');
        this.virtualCheckbox = this.productDataBlock.getByRole('checkbox', { name: 'Virtual' });
        this.downloadableCheckbox = this.productDataBlock.getByRole('checkbox', { name: 'Downloadable' });

        this.generalTab = this.productDataBlock.getByRole('link', { name: 'General' });
        this.inventoryTab = this.productDataBlock.getByRole('link', { name: 'Inventory' });
        this.shippingTab = this.productDataBlock.getByRole('link', { name: 'Shipping' });
        this.linkedProductsTab = this.productDataBlock.getByRole('link', { name: 'Linked Products' });
        this.attributesTab = this.productDataBlock.getByRole('link', { name: 'Attributes' });
        this.variationsTab = this.productDataBlock.getByRole('link', { name: 'Variations' });
        this.advancedTab = this.productDataBlock.getByRole('link', { name: 'Advanced' });

        // General tab fields
        const generalTabContainer = this.productDataBlock.locator('#general_product_data');
        this.productURLTextbox = generalTabContainer.getByRole('textbox', { name: 'Product URL' });
        this.buttonTextTextbox = generalTabContainer.getByRole('textbox', { name: 'Button text' });
        this.regularPriceTextbox = generalTabContainer.getByRole('textbox', { name: 'Regular price' });
        this.salePriceTextbox = generalTabContainer.locator('#_sale_price');
        this.scheduleLink = generalTabContainer.getByRole('link', { name: 'Schedule' });
        this.salePriceDateFromTextbox = generalTabContainer.locator('#_sale_price_dates_from');
        this.salePriceDateToTextbox = generalTabContainer.locator('#_sale_price_dates_to');
        this.cancelLink = generalTabContainer.getByRole('link', { name: 'Cancel' });

        // Inventory Tab fields
        const inventoryTabContainer = this.productDataBlock.locator('#inventory_product_data');
        this.skuTextbox = inventoryTabContainer.getByRole('textbox', { name: 'SKU' });
        this.globalUniquesIDTextbox = inventoryTabContainer.locator('#_global_unique_id');
        this.stockManagementCheckbox = inventoryTabContainer.getByRole('checkbox', { name: 'Stock management' });
        this.inStockStatusRadioBtn = inventoryTabContainer.getByRole('radio', { name: 'In stock' });
        this.outOfStockStatusRadioBtn = inventoryTabContainer.getByRole('radio', { name: 'Out of stock' });
        this.onBackorderRadioBtn = inventoryTabContainer.getByRole('radio', { name: 'On backorder' });
        this.soldIndividuallyChecbox = inventoryTabContainer.getByRole('checkbox', { name: 'Sold individually' });

        // Shipping Tab fields
        const shippingTabContainer = this.productDataBlock.locator('#shipping_product_data');
        this.shippingWeightTextbox = shippingTabContainer.getByRole('textbox', { name: 'Weight' });
        this.shippingDimensionsLengthTextbox = shippingTabContainer.locator('#product_length');
        this.shippingDimensionsWidthTextbox = shippingTabContainer.locator('#product_width');
        this.shippingDimensionsHeightTextbox = shippingTabContainer.locator('#product_height');
        this.shippingClassSelection = shippingTabContainer.getByRole('combobox', { name: 'Shipping class' });

        // Linked Products Tab fields
        const linkedProductsTabContainer = this.productDataBlock.locator('#linked_product_data');
        this.groupedProductTextbox = linkedProductsTabContainer.locator('.form-field:has(#grouped_products) .select2-search__field');
        this.upsellsTextbox = linkedProductsTabContainer.locator('.form-field:has(#upsell_ids) .select2-search__field');
        this.crossSellsTextbox = linkedProductsTabContainer.locator('.form-field:has(#crosssell_ids) .select2-search__field');

        // Attributes Tab fields
        const attributeTabContainer = this.productDataBlock.locator('#product_attributes');
        this.attributeAddNewButton = attributeTabContainer.getByRole('button', { name: 'Add new' });
        this.attributeAddGlobalSelection = attributeTabContainer.getByRole('combobox', { name: 'Add global' });
        this.attributeFirstExpandLink = attributeTabContainer.getByRole('link', { name: 'Expand' }).first();
        this.attributeFirstCloseLink = attributeTabContainer.getByRole('link', { name: 'Close' }).first();
        this.attributeRemoveLink = attributeTabContainer.getByRole('link', { name: 'Remove' });
        this.attributeDragDropButton = attributeTabContainer.locator('.tips.sort[data-tip="Drag and drop to set admin attribute order"]');
        this.attributeToggleButton = attributeTabContainer.locator('.handlediv[title="Click to toggle"]');
        this.attributeNameTextbox = attributeTabContainer.locator('.attribute_name').first();
        this.attributeValueTextarea = attributeTabContainer.locator('textarea[name^="attribute_values"]').first();
        this.attributeVisibleOnProductPageCheckbox = attributeTabContainer.getByRole('checkbox', { name: 'Visible on the product page' }).first();
        this.attributeUsedVariationsCheckbox = attributeTabContainer.getByRole('checkbox', { name: 'Used for variations' }).first();
        this.saveAttributeButton = attributeTabContainer.getByRole('button', { name: 'Save attributes' });
        this.attributeLastExpandLink = attributeTabContainer.getByRole('link', { name: 'Expand' }).last();
        this.attributeLastCloseLink = attributeTabContainer.getByRole('link', { name: 'Close' }).last();

        // Variations Tab fields
        const variationsTabContainer = this.productDataBlock.locator('#variable_product_options');
        this.noVariationsMsg = variationsTabContainer.locator('.add-attributes-message');

        // Advanced Tab fields
        const advancedTabContainer = this.productDataBlock.locator('#advanced_product_data');
        this.advancedPurchaseNoteTextbox = advancedTabContainer.getByRole('textbox', { name: 'Purchase note' });
        this.advancedMenuOrderTextbox = advancedTabContainer.locator('#menu_order');
        this.advancedEnableReviewsCheckbox = advancedTabContainer.getByRole('checkbox', { name: 'Enable reviews' });
        this.advancedAvailablePOSCheckbox = advancedTabContainer.getByRole('checkbox', { name: 'Available for POS' });

        this.productShortDescBlock = page.locator('#postexcerpt');
        this.productShortDescHeader = this.productShortDescBlock.getByRole('heading', { name: 'Product short description', level: 2 });
        this.productShortDescShowHideButton = this.productShortDescBlock.getByRole('button', { name: 'Show or hide panel' });
        this.productShortDescBody = this.productShortDescBlock.locator('.inside');

        this.publishBlock = page.locator('#submitdiv');
        this.publishHeader = this.publishBlock.getByRole('heading', { name: 'Publish', level: 2 });
        this.publishShowHideButton = this.publishBlock.getByRole('button', { name: 'Show or hide panel' });
        this.publishBody = this.publishBlock.locator('.inside');
        this.saveDraftButton = this.publishBlock.getByRole('button', { name: 'Save Draft' });
        this.postStatusLabel = this.publishBlock.locator('.misc-pub-post-status');
        this.publishButton = this.publishBlock.getByRole('button', { name: 'Publish' });

        this.productImageBlock = page.locator('#postimagediv');
        this.productImageHeader = this.productImageBlock.getByRole('heading', { name: 'Product image', level: 2 });
        this.productImageShowHideButton = this.productImageBlock.getByRole('button', { name: 'Show or hide panel' });
        this.productImageBody = this.productImageBlock.locator('.inside');

        this.productGalleryBlock = page.locator('#woocommerce-product-images');
        this.productGalleryHeader = this.productGalleryBlock.getByRole('heading', { name: 'Product gallery', level: 2 });
        this.productGalleryShowHideButton = this.productGalleryBlock.getByRole('button', { name: 'Show or hide panel' });
        this.productGalleryBody = this.productGalleryBlock.locator('.inside');

        this.productCategoriesBlock = page.locator('#product_catdiv');
        this.productCategoriesHeader = this.productCategoriesBlock.getByRole('heading', { name: 'Product categories', level: 2 });
        this.productCategoriesShowHideButton = this.productCategoriesBlock.getByRole('button', { name: 'Show or hide panel' });
        this.productCategoriesBody = this.productCategoriesBlock.locator('.inside');

        this.productTagsBlock = page.locator('#tagsdiv-product_tag');
        this.productTagsHeader = this.productTagsBlock.getByRole('heading', { name: 'Product tags', level: 2 });
        this.productTagsShowHideButton = this.productTagsBlock.getByRole('button', { name: 'Show or hide panel' });
        this.productTagsBody = this.productTagsBlock.locator('.inside');

        this.productBrandsBlock = page.locator('#product_branddiv');
        this.productBrandsHeader = this.productBrandsBlock.getByRole('heading', { name: 'Product brands', level: 2 });
        this.productBrandsShowHideButton = this.productBrandsBlock.getByRole('button', { name: 'Show or hide panel' });
        this.productBrandsBody = this.productBrandsBlock.locator('.inside');
    }

    async verifyProductNameBlockDisplayed() {
        await expect(this.productNameBlock).toBeVisible();
        await expect(this.productNameTextbox).toBeVisible();
    }

    async verifyProductDescriptionBlockDisplayed() {
        await this.productDescriptionHeader.waitFor({ state: 'visible' }); // productDescriptionHeader locator got flaky test so this row to make sure it visible before arsertion. 
        await expect(this.productDescriptionBlock).toBeVisible();
        await expect(this.productDescriptionHeader).toBeVisible();
    }

    async verifyProductDataBlockDisplayed() {
        await expect(this.productDataBlock).toBeVisible();
        await expect(this.productDataHeader).toBeVisible();
    }

    async verifyProductShortDescBlockDisplayed() {
        await expect(this.productShortDescBlock).toBeVisible();
        await expect(this.productShortDescHeader).toBeVisible();
    }

    async verifyPublishBlockDisplayed() {
        await expect(this.publishBlock).toBeVisible();
        await expect(this.publishHeader).toBeVisible();
    }

    async verifyProductImageBlockDisplayed() {
        await expect(this.productImageBlock).toBeVisible();
        await expect(this.productImageHeader).toBeVisible();
    }

    async verifyProductGalleryBlockDisplayed() {
        await expect(this.productGalleryBlock).toBeVisible();
        await expect(this.productGalleryHeader).toBeVisible();
    }

    async verifyProductCategoriesBlockDisplayed() {
        await expect(this.productCategoriesBlock).toBeVisible();
        await expect(this.productCategoriesHeader).toBeVisible();
    }

    async verifyProductTagsBlockDisplayed() {
        await expect(this.productTagsBlock).toBeVisible();
        await expect(this.productTagsHeader).toBeVisible();
    }

    async verifyProductBrandsBlockDisplayed() {
        await expect(this.productBrandsBlock).toBeVisible();
        await expect(this.productBrandsHeader).toBeVisible();
    }

    async verifyBlocksDisplayed() {
        // Product name block
        await this.verifyProductNameBlockDisplayed();

        // Product description block
        await this.verifyProductDescriptionBlockDisplayed();

        // Product data block
        await this.verifyProductDataBlockDisplayed();

        // Product short description block 
        await this.verifyProductShortDescBlockDisplayed();

        // Publish block
        await this.verifyPublishBlockDisplayed();

        // Product image block
        await this.verifyProductImageBlockDisplayed();

        // Product gallery block
        await this.verifyProductGalleryBlockDisplayed();

        // Product categories block
        await this.verifyProductCategoriesBlockDisplayed();

        // Product tags block
        await this.verifyProductTagsBlockDisplayed();

        // Product brands
        await this.verifyProductBrandsBlockDisplayed();
    }

    async verifyCollapsibleProductDataBlock() {
        const isVisible = await this.productDataBody.isVisible();

        if (isVisible) {
            // If body is visible then click to collapse and verify body is hidden
            await this.productDataShowHideButton.click();
            await expect(this.productDataBody).toBeHidden();

            // Continue click to expand  and verify body is visible
            await this.productDataShowHideButton.click();
            await expect(this.productDataBody).toBeVisible();

        } else {
            // If body is hidden then click to expand and verify body is visible
            await this.productDataShowHideButton.click();
            await expect(this.productDataBody).toBeVisible();

            // Continue click to collapse  and verify body is hidden
            await this.productDataShowHideButton.click();
            await expect(this.productDataBody).toBeHidden();
        }
    }

    async verifyCollapsibleProductShortDescBlock() {
        const isVisible = await this.productShortDescBody.isVisible();

        if (isVisible) {
            // If body is visible then click to collapse and verify body is hidden
            await this.productShortDescShowHideButton.click();
            await expect(this.productShortDescBody).toBeHidden();

            // Continue click to expand  and verify body is visible
            await this.productShortDescShowHideButton.click();
            await expect(this.productShortDescBody).toBeVisible();

        } else {
            // If body is hidden then click to expand and verify body is visible
            await this.productShortDescShowHideButton.click();
            await expect(this.productShortDescBody).toBeVisible();

            // Continue click to collapse  and verify body is hidden
            await this.productShortDescShowHideButton.click();
            await expect(this.productShortDescBody).toBeHidden();
        }
    }

    async verifyCollapsiblePublishBlock() {
        const isVisible = await this.publishBody.isVisible();

        if (isVisible) {
            // If body is visible then click to collapse and verify body is hidden
            await this.publishShowHideButton.click();
            await expect(this.publishBody).toBeHidden();

            // Continue click to expand  and verify body is visible
            await this.publishShowHideButton.click();
            await expect(this.publishBody).toBeVisible();

        } else {
            // If body is hidden then click to expand and verify body is visible
            await this.publishShowHideButton.click();
            await expect(this.publishBody).toBeVisible();

            // Continue click to collapse  and verify body is hidden
            await this.publishShowHideButton.click();
            await expect(this.publishBody).toBeHidden();
        }
    }

    async verifyCollapsibleProductImageBlock() {
        const isVisible = await this.productImageBody.isVisible();

        if (isVisible) {
            // If body is visible then click to collapse and verify body is hidden
            await this.productImageShowHideButton.click();
            await expect(this.productImageBody).toBeHidden();

            // Continue click to expand  and verify body is visible
            await this.productImageShowHideButton.click();
            await expect(this.productImageBody).toBeVisible();

        } else {
            // If body is hidden then click to expand and verify body is visible
            await this.productImageShowHideButton.click();
            await expect(this.productImageBody).toBeVisible();

            // Continue click to collapse  and verify body is hidden
            await this.productImageShowHideButton.click();
            await expect(this.productImageBody).toBeHidden();
        }
    }

    async verifyCollapsibleProductGalleryBlock() {
        const isVisible = await this.productGalleryBody.isVisible();

        if (isVisible) {
            // If body is visible then click to collapse and verify body is hidden
            await this.productGalleryShowHideButton.click();
            await expect(this.productGalleryBody).toBeHidden();

            // Continue click to expand  and verify body is visible
            await this.productGalleryShowHideButton.click();
            await expect(this.productGalleryBody).toBeVisible();

        } else {
            // If body is hidden then click to expand and verify body is visible
            await this.productGalleryShowHideButton.click();
            await expect(this.productGalleryBody).toBeVisible();

            // Continue click to collapse  and verify body is hidden
            await this.productGalleryShowHideButton.click();
            await expect(this.productGalleryBody).toBeHidden();
        }
    }

    async verifyCollapsibleProductCategoriesBlock() {
        const isVisible = await this.productCategoriesBody.isVisible();

        if (isVisible) {
            // If body is visible then click to collapse and verify body is hidden
            await this.productCategoriesShowHideButton.click();
            await expect(this.productCategoriesBody).toBeHidden();

            // Continue click to expand  and verify body is visible
            await this.productCategoriesShowHideButton.click();
            await expect(this.productCategoriesBody).toBeVisible();

        } else {
            // If body is hidden then click to expand and verify body is visible
            await this.productCategoriesShowHideButton.click();
            await expect(this.productCategoriesBody).toBeVisible();

            // Continue click to collapse  and verify body is hidden
            await this.productCategoriesShowHideButton.click();
            await expect(this.productCategoriesBody).toBeHidden();
        }
    }

    async verifyCollapsibleProductTagsBlock() {
        const isVisible = await this.productTagsBody.isVisible();

        if (isVisible) {
            // If body is visible then click to collapse and verify body is hidden
            await this.productTagsShowHideButton.click();
            await expect(this.productTagsBody).toBeHidden();

            // Continue click to expand  and verify body is visible
            await this.productTagsShowHideButton.click();
            await expect(this.productTagsBody).toBeVisible();

        } else {
            // If body is hidden then click to expand and verify body is visible
            await this.productTagsShowHideButton.click();
            await expect(this.productTagsBody).toBeVisible();

            // Continue click to collapse  and verify body is hidden
            await this.productTagsShowHideButton.click();
            await expect(this.productTagsBody).toBeHidden();
        }
    }

    async verifyCollapsibleProductBrandsBlock() {
        const isVisible = await this.productBrandsBody.isVisible();

        if (isVisible) {
            // If body is visible then click to collapse and verify body is hidden
            await this.productBrandsShowHideButton.click();
            await expect(this.productBrandsBody).toBeHidden();

            // Continue click to expand  and verify body is visible
            await this.productBrandsShowHideButton.click();
            await expect(this.productBrandsBody).toBeVisible();

        } else {
            // If body is hidden then click to expand and verify body is visible
            await this.productBrandsShowHideButton.click();
            await expect(this.productBrandsBody).toBeVisible();

            // Continue click to collapse  and verify body is hidden
            await this.productBrandsShowHideButton.click();
            await expect(this.productBrandsBody).toBeHidden();
        }
    }

    async verifyCollapsibleBlocks() {
        // - Product data
        await this.verifyCollapsibleProductDataBlock();

        // - Product short description
        await this.verifyCollapsibleProductShortDescBlock();

        // - Publish
        await this.verifyCollapsiblePublishBlock();

        // - Product image
        await this.verifyCollapsibleProductImageBlock();

        // - Product gallery
        await this.verifyCollapsibleProductGalleryBlock();

        // - Product categories
        await this.verifyCollapsibleProductCategoriesBlock();

        // - Product tags
        await this.verifyCollapsibleProductTagsBlock();

        // - Brands
        await this.verifyCollapsibleProductBrandsBlock();
    }

    async verifyProductNameTextboxVisibleAndEnabled() {
        await expect(this.productNameTextbox).toBeVisible();
        await expect(this.productNameTextbox).toBeEnabled();
    }

    async verifyProductDescTextareaVisibleAndEnabled() {
        await expect(this.productDescriptionIframe).toBeVisible();
        await expect(this.productDescriptionTextarea).toBeEnabled();
    }

    async verifyProductDataOptionsVisibleAndEnabled() {
        await expect(this.productDataTypeSelection).toBeVisible();
        await expect(this.productDataTypeSelection).toBeEnabled();

        const optionsExpected = ['Simple product', 'Grouped product', 'External/Affiliate product', 'Variable product'];

        await expect(this.productDataTypeSelection.locator('option')).toHaveText(optionsExpected);
    }

    async clickGeneralTab() {
        await this.generalTab.click();
    }

    async clickInventoryTab() {
        await this.inventoryTab.click();
    }

    async clickShippingTab() {
        await this.shippingTab.click();
    }

    async clickLinkedProductsTab() {
        await this.linkedProductsTab.click();
    }

    async clickAttributesTab() {
        await this.attributesTab.click();
    }

    async clickVariationsTab() {
        await this.variationsTab.click();
    }

    async clickAdvancedTab() {
        await this.advancedTab.click();
    }

    async selectSimpleProductType() {
        await this.productDataTypeSelection.selectOption('Simple product');
    }

    async selectGroupedProductType() {
        await this.productDataTypeSelection.selectOption('Grouped product');
    }

    async selectAffiliateProductType() {
        await this.productDataTypeSelection.selectOption('External/Affiliate product');
    }

    async selectVariableProductType() {
        await this.productDataTypeSelection.selectOption('Variable product');
    }

    async verifySimpleProductFields() {
        await this.selectSimpleProductType();

        await expect(this.generalTab).toBeVisible();
        await expect(this.inventoryTab).toBeVisible();
        await expect(this.shippingTab).toBeVisible();
        await expect(this.linkedProductsTab).toBeVisible();
        await expect(this.attributesTab).toBeVisible();
        await expect(this.variationsTab).toBeHidden();
        await expect(this.advancedTab).toBeVisible();

        await expect(this.virtualCheckbox).toBeVisible();
        await expect(this.virtualCheckbox).toBeEnabled();
        await expect(this.downloadableCheckbox).toBeVisible();
        await expect(this.downloadableCheckbox).toBeEnabled();

        // General Tab fields
        await expect(this.productURLTextbox).toBeHidden();
        await expect(this.buttonTextTextbox).toBeHidden();

        await expect(this.regularPriceTextbox).toBeVisible();
        await expect(this.regularPriceTextbox).toBeEnabled();
        await expect(this.salePriceTextbox).toBeVisible();
        await expect(this.salePriceTextbox).toBeEnabled();
        await expect(this.scheduleLink).toBeVisible();
        await this.scheduleLink.click();
        await expect(this.salePriceDateFromTextbox).toBeVisible();
        await expect(this.salePriceDateFromTextbox).toBeEnabled();
        await expect(this.salePriceDateToTextbox).toBeVisible();
        await expect(this.salePriceDateToTextbox).toBeEnabled();
        await expect(this.cancelLink).toBeVisible();
        await expect(this.cancelLink).toBeEnabled();
        await this.cancelLink.click(); // Click Cancel link to hide the schedule fields. It will be good for next verify in Affiliate product case.

        // Inventory Tab fields
        await this.clickInventoryTab();

        await expect(this.skuTextbox).toBeVisible();
        await expect(this.skuTextbox).toBeEnabled();
        await expect(this.globalUniquesIDTextbox).toBeVisible();
        await expect(this.globalUniquesIDTextbox).toBeEnabled();
        await expect(this.stockManagementCheckbox).toBeVisible();
        await expect(this.stockManagementCheckbox).toBeEnabled();
        await expect(this.stockManagementCheckbox).not.toBeChecked();
        await expect(this.inStockStatusRadioBtn).toBeVisible();
        await expect(this.inStockStatusRadioBtn).toBeEnabled();
        await expect(this.inStockStatusRadioBtn).toBeChecked();
        await expect(this.outOfStockStatusRadioBtn).toBeVisible();
        await expect(this.outOfStockStatusRadioBtn).toBeEnabled();
        await expect(this.outOfStockStatusRadioBtn).not.toBeChecked();
        await expect(this.onBackorderRadioBtn).toBeVisible();
        await expect(this.onBackorderRadioBtn).toBeEnabled();
        await expect(this.onBackorderRadioBtn).not.toBeChecked();
        await expect(this.soldIndividuallyChecbox).toBeVisible();
        await expect(this.soldIndividuallyChecbox).toBeEnabled();
        await expect(this.soldIndividuallyChecbox).not.toBeChecked();

        // Shipping Tab fields
        await this.clickShippingTab();

        await expect(this.shippingWeightTextbox).toBeVisible();
        await expect(this.shippingWeightTextbox).toBeEnabled();
        await expect(this.shippingDimensionsLengthTextbox).toBeVisible();
        await expect(this.shippingDimensionsLengthTextbox).toBeEnabled();
        await expect(this.shippingDimensionsWidthTextbox).toBeVisible();
        await expect(this.shippingDimensionsWidthTextbox).toBeEnabled();
        await expect(this.shippingDimensionsHeightTextbox).toBeVisible();
        await expect(this.shippingDimensionsHeightTextbox).toBeEnabled();
        await expect(this.shippingClassSelection).toBeVisible();
        await expect(this.shippingClassSelection).toBeEnabled();

        // Linked Products Tab fields
        await this.clickLinkedProductsTab();

        await expect(this.groupedProductTextbox).toBeHidden();

        await expect(this.upsellsTextbox).toBeVisible();
        await expect(this.upsellsTextbox).toBeEnabled();
        await expect(this.crossSellsTextbox).toBeVisible();
        await expect(this.crossSellsTextbox).toBeEnabled();

        // Attributes Tab fields
        await this.clickAttributesTab();

        await expect(this.attributeUsedVariationsCheckbox).toBeHidden();

        await expect(this.attributeAddNewButton).toBeVisible();
        await expect(this.attributeAddNewButton).toBeEnabled();
        await expect(this.attributeAddGlobalSelection).toBeVisible();
        await expect(this.attributeAddGlobalSelection).toBeEnabled();
        await expect(this.attributeFirstExpandLink).toBeVisible();
        await expect(this.attributeFirstExpandLink).toBeEnabled();
        await expect(this.attributeFirstCloseLink).toBeVisible();
        await expect(this.attributeFirstCloseLink).toBeEnabled();
        await expect(this.attributeRemoveLink).toBeVisible();
        await expect(this.attributeRemoveLink).toBeEnabled();
        await expect(this.attributeDragDropButton).toBeVisible();
        await expect(this.attributeDragDropButton).toBeEnabled();
        await expect(this.attributeToggleButton).toBeVisible();
        await expect(this.attributeToggleButton).toBeEnabled();
        await expect(this.attributeNameTextbox).toBeVisible();
        await expect(this.attributeNameTextbox).toBeEnabled();
        await expect(this.attributeValueTextarea).toBeVisible();
        await expect(this.attributeValueTextarea).toBeEnabled();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeVisible();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeEnabled();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeChecked();
        await expect(this.saveAttributeButton).toBeVisible();
        await expect(this.saveAttributeButton).not.toBeEnabled();
        await expect(this.attributeLastExpandLink).toBeVisible();
        await expect(this.attributeLastExpandLink).toBeEnabled();
        await expect(this.attributeLastCloseLink).toBeVisible();
        await expect(this.attributeLastCloseLink).toBeEnabled();

        // Advanced Tab fields
        await this.clickAdvancedTab();

        await expect(this.advancedPurchaseNoteTextbox).toBeVisible();
        await expect(this.advancedPurchaseNoteTextbox).toBeEnabled();
        await expect(this.advancedMenuOrderTextbox).toBeVisible();
        await expect(this.advancedMenuOrderTextbox).toBeEnabled();
        await expect(this.advancedEnableReviewsCheckbox).toBeVisible();
        await expect(this.advancedEnableReviewsCheckbox).toBeEnabled();
        await expect(this.advancedEnableReviewsCheckbox).toBeChecked();
        await expect(this.advancedAvailablePOSCheckbox).toBeVisible();
        await expect(this.advancedAvailablePOSCheckbox).toBeEnabled();
        await expect(this.advancedAvailablePOSCheckbox).toBeChecked();
    }

    async verifyGroupedProductFields() {
        await this.selectGroupedProductType();

        await expect(this.generalTab).toBeHidden();
        await expect(this.inventoryTab).toBeVisible();
        await expect(this.shippingTab).toBeHidden();
        await expect(this.linkedProductsTab).toBeVisible();
        await expect(this.attributesTab).toBeVisible();
        await expect(this.variationsTab).toBeHidden();
        await expect(this.advancedTab).toBeVisible();

        await expect(this.virtualCheckbox).toBeHidden();
        await expect(this.downloadableCheckbox).toBeHidden();

        // Inventory Tab fields
        await expect(this.skuTextbox).toBeVisible();
        await expect(this.skuTextbox).toBeEnabled();
        await expect(this.globalUniquesIDTextbox).toBeVisible();
        await expect(this.globalUniquesIDTextbox).toBeEnabled();

        await expect(this.stockManagementCheckbox).toBeHidden();
        await expect(this.inStockStatusRadioBtn).toBeHidden();
        await expect(this.outOfStockStatusRadioBtn).toBeHidden();
        await expect(this.onBackorderRadioBtn).toBeHidden();
        await expect(this.soldIndividuallyChecbox).toBeHidden();

        // Linked Products Tab fields
        await this.clickLinkedProductsTab();

        await expect(this.groupedProductTextbox).toBeVisible();
        await expect(this.groupedProductTextbox).toBeEnabled();
        await expect(this.upsellsTextbox).toBeVisible();
        await expect(this.upsellsTextbox).toBeEnabled();

        await expect(this.crossSellsTextbox).toBeHidden();

        // Attributes Tab fields
        await this.clickAttributesTab();

        await expect(this.attributeUsedVariationsCheckbox).toBeHidden();

        await expect(this.attributeAddNewButton).toBeVisible();
        await expect(this.attributeAddNewButton).toBeEnabled();
        await expect(this.attributeAddGlobalSelection).toBeVisible();
        await expect(this.attributeAddGlobalSelection).toBeEnabled();
        await expect(this.attributeFirstExpandLink).toBeVisible();
        await expect(this.attributeFirstExpandLink).toBeEnabled();
        await expect(this.attributeFirstCloseLink).toBeVisible();
        await expect(this.attributeFirstCloseLink).toBeEnabled();
        await expect(this.attributeRemoveLink).toBeVisible();
        await expect(this.attributeRemoveLink).toBeEnabled();
        await expect(this.attributeDragDropButton).toBeVisible();
        await expect(this.attributeDragDropButton).toBeEnabled();
        await expect(this.attributeToggleButton).toBeVisible();
        await expect(this.attributeToggleButton).toBeEnabled();
        await expect(this.attributeNameTextbox).toBeVisible();
        await expect(this.attributeNameTextbox).toBeEnabled();
        await expect(this.attributeValueTextarea).toBeVisible();
        await expect(this.attributeValueTextarea).toBeEnabled();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeVisible();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeEnabled();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeChecked();
        await expect(this.saveAttributeButton).toBeVisible();
        await expect(this.saveAttributeButton).not.toBeEnabled();
        await expect(this.attributeLastExpandLink).toBeVisible();
        await expect(this.attributeLastExpandLink).toBeEnabled();
        await expect(this.attributeLastCloseLink).toBeVisible();
        await expect(this.attributeLastCloseLink).toBeEnabled();

        // Advanced Tab fields
        await this.clickAdvancedTab();

        await expect(this.advancedPurchaseNoteTextbox).toBeHidden();
        await expect(this.advancedAvailablePOSCheckbox).toBeHidden();

        await expect(this.advancedMenuOrderTextbox).toBeVisible();
        await expect(this.advancedMenuOrderTextbox).toBeEnabled();
        await expect(this.advancedEnableReviewsCheckbox).toBeVisible();
        await expect(this.advancedEnableReviewsCheckbox).toBeEnabled();
        await expect(this.advancedEnableReviewsCheckbox).toBeChecked();
    }

    async verifyAffiliateProductFields() {
        await this.selectAffiliateProductType();

        await expect(this.generalTab).toBeVisible();
        await expect(this.inventoryTab).toBeVisible();
        await expect(this.shippingTab).toBeHidden();
        await expect(this.linkedProductsTab).toBeVisible();
        await expect(this.attributesTab).toBeVisible();
        await expect(this.variationsTab).toBeHidden();
        await expect(this.advancedTab).toBeVisible();

        await expect(this.virtualCheckbox).toBeHidden();
        await expect(this.downloadableCheckbox).toBeHidden();

        // General Tab fields
        await expect(this.productURLTextbox).toBeVisible();
        await expect(this.productURLTextbox).toBeEnabled();
        await expect(this.buttonTextTextbox).toBeVisible();
        await expect(this.buttonTextTextbox).toBeEnabled();
        await expect(this.regularPriceTextbox).toBeVisible();
        await expect(this.regularPriceTextbox).toBeEnabled();
        await expect(this.salePriceTextbox).toBeVisible();
        await expect(this.salePriceTextbox).toBeEnabled();
        await expect(this.scheduleLink).toBeVisible();
        await this.scheduleLink.click();
        await expect(this.salePriceDateFromTextbox).toBeVisible();
        await expect(this.salePriceDateFromTextbox).toBeEnabled();
        await expect(this.salePriceDateToTextbox).toBeVisible();
        await expect(this.salePriceDateToTextbox).toBeEnabled();
        await expect(this.cancelLink).toBeVisible();
        await expect(this.cancelLink).toBeEnabled();
        await this.cancelLink.click();

        // Inventory Tab fields
        await this.clickInventoryTab();

        await expect(this.skuTextbox).toBeVisible();
        await expect(this.skuTextbox).toBeEnabled();
        await expect(this.globalUniquesIDTextbox).toBeVisible();
        await expect(this.globalUniquesIDTextbox).toBeEnabled();

        await expect(this.stockManagementCheckbox).toBeHidden();
        await expect(this.inStockStatusRadioBtn).toBeHidden();
        await expect(this.outOfStockStatusRadioBtn).toBeHidden();
        await expect(this.onBackorderRadioBtn).toBeHidden();
        await expect(this.soldIndividuallyChecbox).toBeHidden();

        // Linked Products Tab fields
        await this.clickLinkedProductsTab();

        await expect(this.groupedProductTextbox).toBeHidden();
        await expect(this.crossSellsTextbox).toBeHidden();

        await expect(this.upsellsTextbox).toBeVisible();
        await expect(this.upsellsTextbox).toBeEnabled();

        // Attributes Tab fields
        await this.clickAttributesTab();

        await expect(this.attributeUsedVariationsCheckbox).toBeHidden();

        await expect(this.attributeAddNewButton).toBeVisible();
        await expect(this.attributeAddNewButton).toBeEnabled();
        await expect(this.attributeAddGlobalSelection).toBeVisible();
        await expect(this.attributeAddGlobalSelection).toBeEnabled();
        await expect(this.attributeFirstExpandLink).toBeVisible();
        await expect(this.attributeFirstExpandLink).toBeEnabled();
        await expect(this.attributeFirstCloseLink).toBeVisible();
        await expect(this.attributeFirstCloseLink).toBeEnabled();
        await expect(this.attributeRemoveLink).toBeVisible();
        await expect(this.attributeRemoveLink).toBeEnabled();
        await expect(this.attributeDragDropButton).toBeVisible();
        await expect(this.attributeDragDropButton).toBeEnabled();
        await expect(this.attributeToggleButton).toBeVisible();
        await expect(this.attributeToggleButton).toBeEnabled();
        await expect(this.attributeNameTextbox).toBeVisible();
        await expect(this.attributeNameTextbox).toBeEnabled();
        await expect(this.attributeValueTextarea).toBeVisible();
        await expect(this.attributeValueTextarea).toBeEnabled();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeVisible();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeEnabled();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeChecked();
        await expect(this.saveAttributeButton).toBeVisible();
        await expect(this.saveAttributeButton).not.toBeEnabled();
        await expect(this.attributeLastExpandLink).toBeVisible();
        await expect(this.attributeLastExpandLink).toBeEnabled();
        await expect(this.attributeLastCloseLink).toBeVisible();
        await expect(this.attributeLastCloseLink).toBeEnabled();

        // Advanced Tab fields
        await this.clickAdvancedTab();

        await expect(this.advancedPurchaseNoteTextbox).toBeHidden();
        await expect(this.advancedAvailablePOSCheckbox).toBeHidden();

        await expect(this.advancedMenuOrderTextbox).toBeVisible();
        await expect(this.advancedMenuOrderTextbox).toBeEnabled();
        await expect(this.advancedEnableReviewsCheckbox).toBeVisible();
        await expect(this.advancedEnableReviewsCheckbox).toBeEnabled();
        await expect(this.advancedEnableReviewsCheckbox).toBeChecked();
    }

    async verifyVariableProductFields() {
        await this.selectVariableProductType();

        await expect(this.generalTab).toBeHidden();
        await expect(this.inventoryTab).toBeVisible();
        await expect(this.shippingTab).toBeVisible();
        await expect(this.linkedProductsTab).toBeVisible();
        await expect(this.attributesTab).toBeVisible();
        await expect(this.variationsTab).toBeVisible();
        await expect(this.advancedTab).toBeVisible();

        await expect(this.virtualCheckbox).toBeHidden();
        await expect(this.downloadableCheckbox).toBeHidden();

        // Inventory Tab fields

        await expect(this.inStockStatusRadioBtn).toBeHidden();
        await expect(this.outOfStockStatusRadioBtn).toBeHidden();
        await expect(this.onBackorderRadioBtn).toBeHidden();

        await expect(this.skuTextbox).toBeVisible();
        await expect(this.skuTextbox).toBeEnabled();
        await expect(this.globalUniquesIDTextbox).toBeVisible();
        await expect(this.globalUniquesIDTextbox).toBeEnabled();
        await expect(this.stockManagementCheckbox).toBeVisible();
        await expect(this.stockManagementCheckbox).toBeEnabled();
        await expect(this.stockManagementCheckbox).not.toBeChecked();
        await expect(this.soldIndividuallyChecbox).toBeVisible();
        await expect(this.soldIndividuallyChecbox).toBeEnabled();
        await expect(this.soldIndividuallyChecbox).not.toBeChecked();

        // Shipping Tab fields
        await this.clickShippingTab();

        await expect(this.shippingWeightTextbox).toBeVisible();
        await expect(this.shippingWeightTextbox).toBeEnabled();
        await expect(this.shippingDimensionsLengthTextbox).toBeVisible();
        await expect(this.shippingDimensionsLengthTextbox).toBeEnabled();
        await expect(this.shippingDimensionsWidthTextbox).toBeVisible();
        await expect(this.shippingDimensionsWidthTextbox).toBeEnabled();
        await expect(this.shippingDimensionsHeightTextbox).toBeVisible();
        await expect(this.shippingDimensionsHeightTextbox).toBeEnabled();
        await expect(this.shippingClassSelection).toBeVisible();
        await expect(this.shippingClassSelection).toBeEnabled();

        // Linked Products Tab fields
        await this.clickLinkedProductsTab();

        await expect(this.groupedProductTextbox).toBeHidden();

        await expect(this.upsellsTextbox).toBeVisible();
        await expect(this.upsellsTextbox).toBeEnabled();
        await expect(this.crossSellsTextbox).toBeVisible();
        await expect(this.crossSellsTextbox).toBeEnabled();

        // Attributes Tab fields
        await this.clickAttributesTab();

        await expect(this.attributeUsedVariationsCheckbox).toBeHidden();

        await expect(this.attributeAddNewButton).toBeVisible();
        await expect(this.attributeAddNewButton).toBeEnabled();
        await expect(this.attributeAddGlobalSelection).toBeVisible();
        await expect(this.attributeAddGlobalSelection).toBeEnabled();
        await expect(this.attributeFirstExpandLink).toBeVisible();
        await expect(this.attributeFirstExpandLink).toBeEnabled();
        await expect(this.attributeFirstCloseLink).toBeVisible();
        await expect(this.attributeFirstCloseLink).toBeEnabled();
        await expect(this.attributeRemoveLink).toBeVisible();
        await expect(this.attributeRemoveLink).toBeEnabled();
        await expect(this.attributeDragDropButton).toBeVisible();
        await expect(this.attributeDragDropButton).toBeEnabled();
        await expect(this.attributeToggleButton).toBeVisible();
        await expect(this.attributeToggleButton).toBeEnabled();
        await expect(this.attributeNameTextbox).toBeVisible();
        await expect(this.attributeNameTextbox).toBeEnabled();
        await expect(this.attributeValueTextarea).toBeVisible();
        await expect(this.attributeValueTextarea).toBeEnabled();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeVisible();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeEnabled();
        await expect(this.attributeVisibleOnProductPageCheckbox).toBeChecked();
        await expect(this.saveAttributeButton).toBeVisible();
        await expect(this.saveAttributeButton).not.toBeEnabled();
        await expect(this.attributeLastExpandLink).toBeVisible();
        await expect(this.attributeLastExpandLink).toBeEnabled();
        await expect(this.attributeLastCloseLink).toBeVisible();
        await expect(this.attributeLastCloseLink).toBeEnabled();

        // Variations Tab fields
        await this.clickVariationsTab();

        await expect(this.noVariationsMsg).toContainText(adminNewProductData.ADMIN_PRODUCT_001.noVariationsMsg);

        // Advanced Tab fields
        await this.clickAdvancedTab();

        await expect(this.advancedPurchaseNoteTextbox).toBeVisible();
        await expect(this.advancedPurchaseNoteTextbox).toBeEnabled();
        await expect(this.advancedMenuOrderTextbox).toBeVisible();
        await expect(this.advancedMenuOrderTextbox).toBeEnabled();
        await expect(this.advancedEnableReviewsCheckbox).toBeVisible();
        await expect(this.advancedEnableReviewsCheckbox).toBeEnabled();
        await expect(this.advancedEnableReviewsCheckbox).toBeChecked();
        await expect(this.advancedAvailablePOSCheckbox).toBeVisible();
        await expect(this.advancedAvailablePOSCheckbox).toBeEnabled();
        await expect(this.advancedAvailablePOSCheckbox).toBeChecked();
    }

    async fillProductName(productName: string) {
        await this.productNameTextbox.fill(productName);
    }

    async fillProductDescription(productDesc: string) {
        await this.productDescriptionTextarea.fill(productDesc);
    }

    async tickOnVirtual() {
        await this.virtualCheckbox.check();
    }

    async tickOnDownloadable() {
        await this.downloadableCheckbox.check();
    }

    async fillRegularPrice(price: number) {
        await this.regularPriceTextbox.fill(String(price));
    }

    async fillSalePrice(price: number) {
        await this.salePriceTextbox.fill(String(price));
        await expect(this.salePriceTextbox).toHaveValue(String(price));
    }

    async clickSaveDraftButton() {
        await expect(this.saveDraftButton).toBeEnabled();
        await this.saveDraftButton.click();
    }

    async clickPublishButton() {
        await expect(this.publishButton).toBeEnabled();
        await this.publishButton.click();
    }

    async createNewProduct(productName: string,
        productDesc: string,
        productType: string,
        regularPrice: number,
        salePrice: number,
        isVirtual?: boolean,
        isDownloadable?: boolean) {
        await this.fillProductName(productName);
        await this.fillProductDescription(productDesc);

        if (productType === 'Simple') {
            await this.selectSimpleProductType();

            if (isVirtual) {
                await this.tickOnVirtual();
            }

            if (isDownloadable) {
                await this.tickOnDownloadable();
            }

            await this.fillRegularPrice(regularPrice);
            await this.fillSalePrice(salePrice);
        } else if (productType === 'Grouped') {
            await this.selectGroupedProductType();
        } else if (productType === 'Affiliate') {
            await this.selectAffiliateProductType();
        } else if (productType === 'Variable') {
            await this.selectVariableProductType();
        }

        // Kiểm tra xem khối Publish có đang expand ko. Nếu không thì click expand
        const isExpanded = await this.publishShowHideButton.getAttribute('aria-expanded');
        if (isExpanded === 'false') {
            await this.publishShowHideButton.click();
            await expect(this.publishShowHideButton).toHaveAttribute('aria-expanded', 'true');
        }

        // Note: Đoạn ấn nút Publish này tôi bị flaky. Lúc ấn được lúc không khi chạy test ở nút Play trên giao diện Visio. 
        // Tôi đã thử debug hoặc chạy test ở terminal nhưng đều Pass. 
        // Tôi cũng đã bật Trace View ở Playwright Extension nhưng đều Pass. 
        // Nên tôi đang chưa rõ do máy tôi ram yếu hay JS của Wordpress có vấn đề hay vấn đề gì đó trong code JS của tôi.
        await this.clickPublishButton();
    }

    async getProductID() {
        // const productID = new URL(this.page.url()).searchParams.get('post');
        const productID = await this.page.locator('#post_ID').inputValue();
        return productID || '';
    }

    async verifyProductCreated() {
        await expect(this.productMessageLabel).toContainText('Product published');
        await expect(this.postStatusLabel).toContainText('Published');
    }

    async clickViewProductLink(): Promise<ProductPage> {
        await this.viewProductLink.click();
        return new ProductPage(this.page);
    }
}