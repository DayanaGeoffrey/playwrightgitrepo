import {test, expect} from "@playwright/test"

test("Verify the title of application",async({page})=>{
    await page.goto("https://www.instagram.com/?hl=en")
    await expect(page).toHaveTitle("Instagram")

    let titleofpage: string = await page.title();
    console.log(titleofpage);
    
})