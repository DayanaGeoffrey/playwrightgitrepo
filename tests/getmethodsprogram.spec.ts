import {expect, Locator, test} from "@playwright/test"
/*getByAlttext*/ 

// test("getByAlttext",async({page})=>{
//    await page.goto("https://demowebshop.tricentis.com/")
//   let logo:Locator= page.getByAltText("Tricentis Demo Web Shop",{exact: true})
//   await expect(logo).toBeVisible()
// })

// /*getBytext*/ 

// test("getBytext",async({page})=>{
//    await page.goto("https://demowebshop.tricentis.com/")
//   let text:Locator= page.getByText("Featured products")
//   await expect(text).toBeVisible()
// })

// /*getByRole*/ 

// test ("getByRole",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     await page.getByRole("link",{name:'Register'}).click()
//     await page.getByRole("radio",{name: 'Male', exact:true}).click()
//     await page.getByRole("textbox",{name: 'First name:'}).fill("Dayana")
//     await page.getByRole("textbox",{name:'Last name:'}).fill("E")
//     await page.getByRole("textbox",{name:'Email:'}).fill("test@gmail.com")
//     await page.getByRole("textbox",{name:'Password:', exact:true}).fill("test@gmail")
//     await page.getByRole("textbox",{name:'Confirm password:', exact:true}).fill("test@gmail")
//     await page.getByRole("button",{name: 'Register', exact:true}).click()
//  await page.pause()
// })

/*getByLabel*/ 
// test.only("getByLabel",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     await page.getByRole("link",{name:'Log in'}).click()
//     await page.getByLabel("Email:").fill("ahfd@gmail.com")
//     await page.getByLabel("Password:").fill("ahfd@gmail")
//     await page.waitForTimeout(5000)

// })

/*getByPlaceholder*/ 
// test.only("getByPlaceholder",async({page})=>{
//     await page.goto("https://www.amazon.in/")
//     await page.getByPlaceholder("Search Amazon.in")
//     await page.waitForTimeout(5000)

// })

/*getByTitle*/ 
// test.only("getByTitle",async({page})=>{
//     await page.goto("https://demowebshop.tricentis.com/")
//     await page.getByTitle("Show details for 14.1-inch Laptop").first().click()
//     await page.waitForTimeout(5000)

// })

/*getByTestId*/ 
test.only("getByTestId",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByTestId("username").fill("dayana")
    await page.waitForTimeout(5000)
})