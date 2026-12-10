import {Locator, test} from "@playwright/test"




/*fill*/
test("fill",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("input#small-searchterms").fill("mobile")
    await page.waitForTimeout(2000)
    await page.locator("input#small-searchterms").fill("amazon")
    await page.waitForTimeout(2000)

})

/*type*/
test("type",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("input#small-searchterms").type("mobile")
    await page.waitForTimeout(2000)
    await page.locator("input#small-searchterms").type("hello")
    await page.waitForTimeout(2000)

})

/*clear and click*/

test("clear and click",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("input#small-searchterms").type("mobile")
    await page.waitForTimeout(2000)
    await page.locator("input#small-searchterms").type("hello")
    await page.waitForTimeout(2000)
    await page.locator("input#small-searchterms").clear()
    await page.locator("input#small-searchterms").fill("reenter")

    await page.click(".button-1.search-box-button")

})

/*innertext*/
test("innertext",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com")
    // let text:string= await page.locator("a[text()='$25 Virtual Gift Card']").innerText()
    // console.log(text);

    let alltext:Locator = page.locator(".product-title")
    console.log(await alltext.nth(2).innerText());
    
    let count= await alltext.count()

    for(let i=0;i<count;i++)
    {
        console.log(await alltext.nth(i).innerText());
        
    }
    


})

/*textcontent*/
test("textcontent",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com")
    // let text = await page.locator("a[text()='$25 Virtual Gift Card']").textContent()
    // console.log(text);

    let alltext:Locator = page.locator(".product-title")
    console.log(await alltext.nth(2).textContent());
    
    let count= await alltext.count()

    for(let i=0;i<count;i++)
    {
        console.log(await alltext.nth(i).textContent());
        
    }
})

/*allinnertext*/

test("allinnertext",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let alltext:string[]= await page.locator(".product-title").allInnerTexts()
    console.log(alltext);
    
})

/*alltextcontent*/
test("alltextcontent",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let alltext:string[]= await page.locator(".product-title").allTextContents()
    console.log(alltext);
})


/*inputvalue*/

test("inputvalue",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let textfield= page.locator("input#small-searchterms")
    await textfield.fill("helo")
    console.log(await textfield.inputValue());
    
})

/*getAttribute*/

test("getAtrribute",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let textfield= page.locator("input#small-searchterms")
    console.log(await textfield.getAttribute("type"));
    console.log(await textfield.getAttribute("class"));
    console.log(await textfield.getAttribute("value"));
    console.log(await textfield.getAttribute("id"));

})

/*all*/

test("all",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let alltext:Locator[]= await page.locator(".product-title").all()
    // console.log(alltext);
    
    for(let a of alltext)
    {
        console.log(await a.innerText());
        
    }
})



/*Assignment*/
// 1) Navigate to demoshop locate all the link print all the visible text of link on console(innertext) without all() method
//  2) Navigate to Sauce demo>Login>locate all the "add to cart button" and add that button to cart
// 3)[using xpath by position] Navigate to demoshop locate all 6 product name> print the visible text of only last 2 products


/*1*/

test("firsttask",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let alltext:Locator = await page.locator('//a')
    let count = await alltext.count()
    for(let i=0;i<count;i++)
    {
        console.log(await alltext.nth(i).innerText());
        
    }  
})

/*2*/
test("Secondtask",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("//input[@placeholder='Username']").fill("standard_user")
    await page.locator("//input[@placeholder='Password']").fill("secret_sauce")
    await page.locator("//input[@type='submit']").click()
    let alltext:Locator[] = await page.locator(".btn_inventory ").all()
    for (let a of alltext)
    {
        console.log(await a.click());
        await page.waitForTimeout(2000)
    }
})

/*3*/
test("thirdtask",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let alltext:Locator= await page.locator(".product-title")
    
    let count = await alltext.count()

    for(let i=count-2; i<count;i++)
    {
        console.log(await alltext.nth(i).innerText());
         await page.waitForTimeout(2000)
    }

})


/*isvisible*/
test("isvisble",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("//input[@placeholder='Username']").fill("standard_user")
    await page.locator("//input[@placeholder='Password']").fill("secret_sauce")
    let image = page.locator("//input[@type='submit']")
    await page.waitForTimeout(2000)
    console.log(await image.isVisible());
    
})

/*isenabled*/

test("isenabled",async({page})=>{
    await page.goto("https://www.instagram.com/")
    await page.locator("[name='email']").fill("standard_user")
    await page.locator("[name='pass']").fill("ssdfe")

    let button = page.locator("[aria-label='Log In']")
     await page.waitForTimeout(2000)
    console.log(await button.isEnabled());
    
})

/*isdisabled*/

test("isdisabled",async({page})=>{
    await page.goto("https://www.instagram.com/")
    await page.locator("[name='email']").fill("standard_user")
    await page.locator("[name='pass']").fill("ssdfe")

    let button = page.locator("[aria-label='Log In']")
     await page.waitForTimeout(2000)
    console.log(await button.isDisabled());
    
})

/*iseditable*/
test("iseditable",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let inputfield= page.locator("input#small-searchterms")
    await page.waitForTimeout(2000)
    console.log(await inputfield.isEditable());
    
})

/*checkanduncheck*/
test.only("checkanduncheck",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/ ")
    /*radio button*/await page.locator("#female").check()
   /*checkbox*/ await page.locator("#monday").check()
    await page.locator("#saturday").check()
    await page.waitForTimeout(5000)
   /*checkbox*/  await page.locator("#monday").uncheck()
    /*checkbox*/await page.locator("#saturday").uncheck()
     await page.waitForTimeout(5000)
    })