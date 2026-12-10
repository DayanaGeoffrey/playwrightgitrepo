import {expect, test} from "@playwright/test"

test("autoretryingassertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    /* tohaveurl */
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/")

    /* tohavetitle */
    await expect(page).toHaveTitle("Demo Web Shop")

   /* tobevisible */
   let logo= page.locator("[alt='Tricentis Demo Web Shop']")
   await expect(logo).toBeVisible()

   /* tohavevalue */
  let textfield = page.locator("input#small-searchterms")
  await textfield.fill("abcd")
  await expect(textfield).toHaveValue("abcd")

  /* tohavetext */
  await expect(page.locator("//a[.='$25 Virtual Gift Card']"))
  .toHaveText("$25 Virtual Gift Card")

  /* tocontain */
await expect(page.locator("//a[.='$25 Virtual Gift Card']"))
.toContainText("Virtual Gift Card")

 /* tohavescreenshot */
 await expect(page).toHaveScreenshot("demo.png")
})

/*nonretryingassertion */
test.only("nonretryingassertion",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")

    let urlofapp = page.url()
    expect(urlofapp).toBe("https://demowebshop.tricentis.com/")

    let titleofapp= await page.title()
    expect(titleofapp).toBe('Demo Web Shop')

    
})

