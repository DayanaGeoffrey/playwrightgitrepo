import test, { expect } from "@playwright/test"
import data from "./testdata/multipledata.json"



for (const d of data)
{
    test.only(`multipledata ${d.id}`,()=>{
    console.log(d.url);
    console.log(d.username);
    console.log(d.password);
    console.log(d.assertion);
})

    test.only(`saucelabmultiplelogindata ${d.id}`,async({page})=>{
    let Url = d.url
    let Username = d.username
    let Password= d.password
    let Assertion= d.assertion
    await page.goto(Url)
    await page.locator("#user-name").fill(Username)
    await page.locator("#password").fill(Password)
    await page.locator("#login-button").click()
    await expect(page).toHaveURL(Assertion)
    })
}