import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for the inventory page
 */
class InventoryPage extends Page {
    /**
     * define selectors using getter methods
     */
    public get addToCartButton () {
        return $('#add-to-cart-sauce-labs-backpack');
    }

    public get cartLink () {
        return $('.shopping_cart_link');
    }

    public get menuButton () {
        return $('#react-burger-menu-btn');
    }

    public get logoutLink () {
        return $('#logout_sidebar_link');
    }

    /**
     * a method to add a product to cart
     */
    public async addProductToCart () {
        await this.addToCartButton.click();
    }

    /**
     * go to cart
     */
    public async goToCart () {
        await this.cartLink.click();
    }

    /**
     * logout
     */
    public async logout () {
        await this.menuButton.click();
        await this.logoutLink.click();
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    public open () {
        return super.open('inventory.html');
    }
}

export default new InventoryPage();
