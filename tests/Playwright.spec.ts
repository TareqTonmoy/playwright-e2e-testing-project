import { test, expect } from '@playwright/test';

test.only('Register and checkout', async ({ page }) => {
test.setTimeout(90000);

  const timestamp = Date.now();
  const name = 'Tareq Tonmoy';
  const email = `tareq${timestamp}@test.com`;
 

  await page.goto('https://automationexercise.com/login');

  await page.locator('[data-qa="signup-name"]').fill(name);
  await page.locator('[data-qa="signup-email"]').fill(email);
  await page.locator('[data-qa="signup-button"]').click();

  // continue account creation...

 
  await expect(page.getByText('Enter Account Information')).toBeVisible();

  await page.getByRole('radio', { name: 'Mr.' }).check();

  await page.getByLabel('Password').fill('Tareq@123');

  await page.getByRole('combobox').nth(0).selectOption('29');    
await page.getByRole('combobox').nth(1).selectOption('9');     
await page.getByRole('combobox').nth(2).selectOption('1996');  

  await page.getByLabel('Sign up for our newsletter!').check();
  await page.getByLabel('Receive special offers from our partners!').check();

  await page.getByLabel('First name').fill('Tareq');
  await page.getByLabel('Last name').fill('Mahmud');
  await page.locator('[data-qa="company"]').fill('Intelligent Machines');
 await page.locator('[data-qa="address"]').fill('Kawla, Dhaka');
await page.locator('[data-qa="address2"]').fill('Apartment 358/A');

  await page.getByRole('combobox', { name: 'Country' }).selectOption('India');

  await page.getByLabel('State').fill('Dhaka');
  await page.getByLabel('City').fill('Dhaka');
  await page.locator('[data-qa="zipcode"]').fill('1229');
  await page.getByLabel('Mobile Number').fill('01867075123');

  await page.getByRole('button', { name: 'Create Account' }).click();
  await expect(page.getByText('Account Created!')).toBeVisible();

  
await page.getByRole('link', { name: 'Continue' }).click();

 //confirm returned to home page
await expect(page).toHaveURL('https://automationexercise.com/');


// Add products
for (let i = 1; i <= 2; i++) {

  await page.locator(`a[data-product-id="${i}"]`).first().click();

  await expect(page.getByText('Added!')).toBeVisible();

  await page.getByRole('button', {name: 'Continue Shopping'}).click();
}

// Click Cart from top menu
await page.getByRole('link', { name: 'Cart' }).click();
await expect(page).toHaveURL(/\/view_cart/);

// Click Proceed To Checkout
await page.locator('.check_out').click();
await expect(page).toHaveURL(/\/checkout/);

// Click Place Order
await page.locator('a[href="/payment"]').scrollIntoViewIfNeeded();
await page.locator('a[href="/payment"]').click();


// Payment page
await expect(page).toHaveURL(/\/payment/);
await page.locator('[data-qa="name-on-card"]').waitFor({ state: 'visible' });

await page.locator('[data-qa="name-on-card"]').fill('xyz');
await page.locator('[data-qa="card-number"]').fill('111111111');
await page.locator('[data-qa="cvc"]').fill('111');
await page.locator('[data-qa="expiry-month"]').fill('11');
await page.locator('[data-qa="expiry-year"]').fill('1996');

await page.locator('[data-qa="pay-button"]').click();

// Order placed page
await expect(page.locator('[data-qa="order-placed"]')).toBeVisible();
await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible();

// Click Continue
await page.locator('[data-qa="continue-button"]').click();

// Logout from top menu
await page.locator('a[href="/logout"]').click();

// Verify login page opened
await expect(page).toHaveURL('https://automationexercise.com/login');


});