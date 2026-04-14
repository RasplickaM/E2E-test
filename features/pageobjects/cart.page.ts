import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for the cart page
 */
class CartPage extends Page {
    /**
     * define selectors using getter methods
     */
    public get cartItem () {
        return $('.cart_item');
    }

    public get checkoutButton () {
        return $('#checkout');
    }

    /**
     * check if product is in cart
     */
    public async hasProductInCart () {
        return await this.cartItem.isDisplayed();
    }

    /**
     * proceed to checkout
     */
    public async proceedToCheckout () {
        await this.checkoutButton.click();
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    public open () {
        return super.open('cart.html');
    }
}

export default new CartPage();
