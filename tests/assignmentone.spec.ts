import {test,expect} from "@playwright/test"


/*testcase1  1. Open the website https://automationexercise.com/products
 2. Hover over the first product
 3. Click the “Add to cart” button that appears in the overlay
 4. WAIT until the popup is visible
 5. Assertion: the popup text is “Your product has been added to cart.”

  */

test("tescase1",async({page})=>{
   await page.goto('https://automationexercise.com/products')
  await page.locator('.single-products').first().hover()
  await page.locator('.product-overlay a.add-to-cart').first().click()
  await page.locator('#cartModal').waitFor({ state: 'visible' })
  await expect(page.getByText('Your product has been added to cart.')).toHaveText('Your product has been added to cart.')
})


/*testcase2  1. Open the website https://www.easemytrip.com
2. Click on the Departure date field
3. WAIT until the calendar is visible
4. Click on date feb 3
  */

test.only("tescase2",async({page})=>{
await page.goto('https://www.easemytrip.com')
  await page.locator('#Oneway').click()
  await page.locator('#Nxtbtn').click()
  await page.locator('#Nxtbtn').click()
  await page.waitForTimeout(3000)
  await page.locator("//div[@class='day selected ng-star-inserted']").click();
  
})

/*testcase3  1. Open the website https://www.google.com
2 .locate textfield ,enter play
3 .Click on the suggestion playwright
Assertion: the URL contains playwright
  */

test("testcase3",async({page})=>{
    await page.goto('https://www.google.com')

  
  await page.locator('[name="q"]').fill('playwr')

  await page.locator('//ul[@role="listbox"]//li//span[normalize-space()="playwright"]').first().click()
  await expect(page).toHaveURL(/playwright/)
})


/*testcase4  OrangeHRM add an employee and search in the Employee List

1. Open the website https://opensource-demo.orangehrmlive.com
2. Locate the username and password field and enter Admin and admin123
3. Click on the Login button Assertion: the URL contains dashboard
4. Click on PIM in the left menu
5. Click on Add Employee
6. Locate the first name field, enter eg(amruta) and Locate the last name field, enter eg(R)
7. Click on the Save button Assertion: the URL contains viewPersonalDetails
8. Click on Employee List
9. Locate the Employee Name field, enter eg{amruta}
10. Click on the Search button Assertion: the results table shows "amruta"
11. Click on the user dropdown (top right corner)
12. Click on Logout  
  */

test("testcase4",async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com');

  // 2. Locate the username and password field and enter Admin and admin123 (Built-in Locator + WebElement Control)
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');

  // 3. Click on the Login button & Assertion: the URL contains dashboard (Built-in Locator + Assertion)
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/dashboard/);

  // 4. Click on PIM in the left menu (XPath + WebElement Control)
  await page.locator('//span[text()="PIM"]').click();

  // 5. Click on Add Employee (XPath + WebElement Control)
  await page.locator('//a[text()="Add Employee"]').click();

  // 6. Locate the first name field, enter "amruta" and last name field, enter "R" (Built-in Locator + WebElement Control)
  await page.getByPlaceholder('First Name').fill('amruta');
  await page.getByPlaceholder('Last Name').fill('R');

  // 7. Click on the Save button & Assertion: the URL contains viewPersonalDetails (Built-in Locator + Assertion)
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page).toHaveURL(/viewPersonalDetails/, { timeout: 15000 });

  // 8. Click on Employee List (XPath + WebElement Control)
  await page.locator('//a[text()="Employee List"]').click();

  // 9. Locate the Employee Name field, enter "amruta" (XPath + WebElement Control)
  await page.locator('//label[text()="Employee Name"]/../following-sibling::div//input').fill('amruta');

  // 10. Click on the Search button & Assertion: the results table shows "amruta" (Built-in Locator + CSS + Assertion)
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.locator('.oxd-table-body')).toContainText('amruta');

  // 11. Click on the user dropdown in the top right corner (CSS Locator + WebElement Control)
  await page.locator('.oxd-userdropdown-tab').click();

  // 12. Click on Logout (Built-in Locator + WebElement Control)
  await page.getByRole('menuitem', { name: 'Logout' }).click();

  
})