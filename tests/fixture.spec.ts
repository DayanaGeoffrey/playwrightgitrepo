import {test} from "@playwright/test"

// test("page fixture",async({page})=>{
//  await page.goto("https://demowebshop.tricentis.com/")
//  await page.waitForTimeout(2000);
//  await page.goto("https://www.instagram.com/?hl=en")
//  await page.waitForTimeout(2000);
// })


// test("browser fixture", async({browser})=>{
//     let context1 =  await browser.newContext()
//     let page1 = await context1.newPage()
//     page1.goto("https://demowebshop.tricentis.com/")
//     await page1.waitForTimeout(5000);

//     let context2 =  await browser.newContext()
//     let page2 = await context1.newPage()
//      page2.goto("https://www.instagram.com/?hl=en")
//      await page2.waitForTimeout(5000);
// })

// test("context fixture",async({context})=>{
//   let page1 = await  context.newPage()
//   page1.goto("https://www.instagram.com/?hl=en")
//   await page1.waitForTimeout(5000);
 
//   let page2 = await context.newPage()
//      page2.goto("https://demowebshop.tricentis.com/")
//      await page2.waitForTimeout(5000);
  

// })

test("context fixture",async({context, browserName})=>{
    console.log(browserName);
    
  let page1 = await  context.newPage()
  page1.goto("https://www.instagram.com/?hl=en")
  await page1.waitForTimeout(5000);
 
  let page2 = await context.newPage()
     page2.goto("https://demowebshop.tricentis.com/")
     await page2.waitForTimeout(5000);
  

})