import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../pageobjects/login.page.js';
import InventoryPage from '../pageobjects/inventory.page.js';
import CartPage from '../pageobjects/cart.page.js';
import CheckoutPage from '../pageobjects/checkout.page.js';

console.log('steps loaded');

Given('I am on the login page', async function () {
    await LoginPage.open();
});

When('I enter username {string} and password {string}', async function (username: string, password: string) {
    await LoginPage.inputUsername.setValue(username);
    await LoginPage.inputPassword.setValue(password);
});

When('I click the login button', async function () {
    await LoginPage.btnSubmit.click();
});

Then('I should be logged in successfully', async function () {
    await expect(browser).toHaveUrl(expect.stringContaining('inventory'));
});

Then('I should see an error message {string}', async function (message: string) {
    await expect(LoginPage.errorMessage).toHaveText(message);
});

When('I login with valid user', async function () {
    await LoginPage.login('standard_user', 'secret_sauce');
});

Then('I should be on the inventory page', async function () {
    await expect(browser).toHaveUrl(expect.stringContaining('inventory'));
});

When('I add a product to cart', async function () {
    await InventoryPage.addProductToCart();
});

When('I go to cart', async function () {
    await InventoryPage.goToCart();
});

Then('I should see the product in cart', async function () {
    const isDisplayed = await CartPage.hasProductInCart();
    await expect(isDisplayed).toBe(true);
});

When('I proceed to checkout', async function () {
    await CartPage.proceedToCheckout();
});

When('I fill required information with first name {string}, last name {string}, postal code {string}', async function (firstName: string, lastName: string, postalCode: string) {
    await CheckoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
});

When('I finish the order', async function () {
    await CheckoutPage.finishOrder();
});

Then('I should see the message {string}', async function (message: string) {
    await expect(CheckoutPage.completeMessage).toHaveText(message);
});

Then('I should be logged in', async function () {
    await expect(browser).toHaveUrl(expect.stringContaining('inventory'));
});

When('I logout', async function () {
    await InventoryPage.logout();
});

Then('I should be redirected to the login page', async function () {
    await expect(browser).toHaveUrl('https://www.saucedemo.com/');
});
