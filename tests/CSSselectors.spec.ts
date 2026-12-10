import {test} from "@playwright/test"

test("cssselector",async({page})=>{
    await page.goto("https://www.saucedemo.com/")

    /* ID */
    // await page.locator("#user-name").fill("standard_user")

    /* tagname +ID */
    await page.locator("input#user-name").fill("standard_user")
   
   /* attribute */

//    await page.locator("[name='password']").fill("secret_sauce")
   
   /* attribute + tagname*/

    await page.locator("input[name='password']").fill("secret_sauce")
   
   /* class*/
//    await page.locator(".submit-button").click()
   
   /* class + tagname*/
   await page.locator("input.submit-button").click()
    await page.waitForTimeout(5000)
    



})