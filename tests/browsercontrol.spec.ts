import { chromium, test} from "@playwright/test";


/* page.viewportsize */

test("browsercontrol",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let size= page.viewportSize()
    console.log(size);
 await page.waitForTimeout(7000)
 
 /* page.Setviewportsize */
   await page.setViewportSize({width:800, height: 500})
   let size1= page.viewportSize()
    console.log(size1);
   await page.waitForTimeout(7000)

/* title method */
   let titleofapp: string = await page.title()
    console.log(titleofapp);
/*   url method */
   let urlofapp: string = page.url()
   
   console.log(urlofapp);

/*  context cookies & context newpage  */
test.only("contextcookies", async({browser})=>{
    const context1 = await browser.newContext()
    const page1= await context1.newPage()
   await page1.goto("https://demowebshop.tricentis.com/")
    console.log(await context1.cookies());

    const context2 = await browser.newContext()
    const page2= await context2.newPage()
   await page2.goto("https://demowebshop.tricentis.com/")
    console.log(await context2.cookies());

/* chromium.launch */

test.only("chromium",async({})=>{
    let browser = await chromium.launch()
    let context =await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://www.google.com/")
})

/* screenshot*/
    test.only("screenshot", async({page})=>{
        await page.goto("https://www.google.com/")
        // await page.screenshot({path:"screenshot/googleSS.png"})
       
        let time = new Date().getTime()
         await page.screenshot({path:`screenshot/googleSS_${time}.png`})

    })
})
   


})