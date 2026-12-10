import {test} from "@playwright/test"

/*xpathbyattribute*/
test("xpathByattribute",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("//input[@name='username']").fill("Admin")
await page.locator("//input[@type='password']").fill("admin123")
await page.locator("//button[@type='submit']").click()
await page.waitForTimeout(2000)
})

/*xpathbytext*/

test("xpathBytext",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("input#user-name").fill("standard_user")
await page.locator("input[name='password']").fill("secret_sauce")
await page.locator("input.submit-button").click()
await page.locator("//div[text()='Sauce Labs Backpack']").click()
await page.waitForTimeout(2000)
})


/*xpathbycontains*/

test("xpathBycontains",async({page})=>{
await page.goto("https://www.amazon.in/")
/* if the elements are dynamic*/ await page.locator("//input[contains(@placeholder, 'Search Amazon.in')]").fill("iphone 18 pro")
await page.locator("//input[contains(@id,'nav-search-submit-button')]").click()
/* if the text is very lengthy*/ await page.locator("//span[contains(text(),'iPhone 18 Pro')]").first().click()
await page.waitForTimeout(2000)
})

/*xpathbymultipleattibute*/
test("xpathbymultipleattibute",async({page})=>{
await page.goto("https://en.wikipedia.org/wiki/Main_Page")
await page.locator("//input[@placeholder='Search Wikipedia' and @title='Search Wikipedia [alt-f]']").fill("hello")
await page.waitForTimeout(2000)


})


/*assignment*/
test("assignmentyoutube",async({page})=>{

  await  page.goto("https://www.youtube.com/")
  await  page.locator("//input[contains(@placeholder,'Search')]").fill("Puttamali")
  await  page.locator("//button[contains(@title,'Search')]").click()
  await page.locator("//a[contains(@title,'Puttamalli Song')]").first().click()
  await page.waitForTimeout(5000)

})


/*xpathBySurrounding*/
test("xpathBySurrounding",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/gift-cards")
    await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").click()
    await page.waitForTimeout(2000)
})


/*assignmentforxpathbysurr*/

test("assignmentforxpathbysurr",async({page})=>{
    await page.goto("https://www.easemytrip.com/")
    await page.locator("//input[@id='ddate']").click()
    await page.locator("//div[text()='Oct 2026']/../..//li[text()='27']").click()
    await page.waitForTimeout(2000)

})

/* xpath starts-with */
test("xpathstarts-with",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//input[starts-with(@placeholder,'Search')]").fill("iphone 18 pro")
await page.locator("//input[starts-with(@id,'nav-search')]").click()
await page.waitForTimeout(2000)

})


/*xpathbyindexing*/
test("xpathbyindexing",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("(//input[@value='Add to cart'])[4]").click()
/*last()*/ await page.locator("(//input[@value='Add to cart'])[last()]").click()
/*position()*/ await page.locator("(//input[@value='Add to cart'])[position()=3]").click()
await page.waitForTimeout(2000)
})

/*xpathbynormalizesspace*/
test.only("xpathbynormalizesspace",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("(//a[normalize-space(text())='Books'])[1]").click()
await page.waitForTimeout(2000)
})

