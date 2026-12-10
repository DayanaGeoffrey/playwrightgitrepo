import {test} from "@playwright/test"

test("keyboadaction",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("#name").click()
 /*type */   
    // await page.keyboard.type("dayana")

 /*insert text */   
    await page.keyboard.insertText("dayanae")

/*press */
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")
    await page.keyboard.press("Tab")
    await page.keyboard.press("Control+V")

/*Up n down */
    await page.keyboard.down("Tab")
    await page.keyboard.up("Tab")
    await page.keyboard.insertText("dayanae")
    await page.waitForTimeout(5000)
})

/*Assignment */
test.only("keyboadactionassignment",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
    await page.locator("#name").click()
  await page.keyboard.down("Shift")
  await page.keyboard.press("d")
  await page.keyboard.press("a")
  await page.keyboard.press("y")
  await page.keyboard.press("a")
  await page.keyboard.press("n")
  await page.keyboard.press("a")
  await page.keyboard.up("Shift")    

  await page.waitForTimeout(5000)
})


   