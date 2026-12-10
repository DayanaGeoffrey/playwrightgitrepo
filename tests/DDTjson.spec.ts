import test, { expect } from "@playwright/test"
import data from "./testdata/data.json"

test("singledata",()=>{
    console.log(data.url)
    console.log(data.username)
    console.log(data.password)
    console.log(data.assertion)
    
})

test("saucelabsingledata",async({page})=>{
    let Url = data.url
    let Username = data.username
    let Password= data.password
    let Assertion= data.assertion
    await page.goto(Url)
    await page.locator("#user-name").fill(Username)
    await page.locator("#password").fill(Password)
    await page.locator("#login-button").click()
    await expect(page).toHaveURL(Assertion)
})



