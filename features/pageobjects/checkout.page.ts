import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for the checkout page
 */
class CheckoutPage extends Page {
    /**
     * define selectors using getter methods
     */
    public get firstNameInput () {
        return $('#first-name');
    }

    public get lastNameInput () {
        return $('#last-name');
    }

    public get postalCodeInput () {
        return $('#postal-code');
    }

    public get continueButton () {
        return $('#continue');
    }

    public get finishButton () {
        return $('#finish');
    }

    public get completeMessage () {
        return $('.complete-header');
    }

    /**
     * fill checkout information
     */
    public async fillCheckoutInfo (firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.setValue(firstName);
        await this.lastNameInput.setValue(lastName);
        await this.postalCodeInput.setValue(postalCode);
        await this.continueButton.click();
    }

    /**
     * finish the order
     */
    public async finishOrder () {
        await this.finishButton.click();
    }

    /**
     * get the complete message
     */
    public async getCompleteMessage () {
        return await this.completeMessage.getText();
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    public open () {
        return super.open('checkout-step-one.html');
    }
}

export default new CheckoutPage();
