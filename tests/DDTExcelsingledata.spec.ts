import test from "@playwright/test"
import excel from "exceljs"
import path from "path"

test("singledataexcel",async()=>{
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"./testdata/data.xlsx"))
   let sheet= book.getWorksheet("Singledata")

    let url=sheet!.getRow(2).getCell(1).toString()
    let username= sheet!.getRow(2).getCell(2).toString()
    let password= sheet!.getRow(2).getCell(3).toString()
    console.log(url);
    console.log(username);
    console.log(password);

})


/*Using login */
test("singledataexcellogin",async({page})=>{
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"./testdata/data.xlsx"))
   let sheet= book.getWorksheet("Singledata")

    let url=sheet!.getRow(2).getCell(1).toString()
    let username= sheet!.getRow(2).getCell(2).toString()
    let password= sheet!.getRow(2).getCell(3).toString()
    await page.goto(url)
    await page.locator("#user-name").fill(username)
    await page.locator("#password").fill(password)
    await page.locator("#login-button").click()
})