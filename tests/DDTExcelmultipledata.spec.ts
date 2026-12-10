import test from "@playwright/test"
import excel from "exceljs"
import path from "path"

// const totalrow=4
// for(let row=2;row<=totalrow;row++)
// {
//     test(`multipledatadat ${row}`,async({page})=>{
//         let book=new excel.Workbook()
//         await book.xlsx.readFile(path.join(__dirname,"./testdata/data.xlsx"))
//         let sheet=book.getWorksheet("Multipledata")
//         let url=sheet!.getRow(row).getCell(1).toString()
//     let username= sheet!.getRow(row).getCell(2).toString()
//     let password= sheet!.getRow(row).getCell(3).toString()
//     console.log(url);
//     console.log(username);
//     console.log(password);
//     })
// }


/*Using login */
const totalrow=4
for(let row=2;row<=totalrow;row++)
{
    test(`multipledatadat ${row}`,async({page})=>{
        let book=new excel.Workbook()
        await book.xlsx.readFile(path.join(__dirname,"./testdata/data.xlsx"))
        let sheet=book.getWorksheet("Multipledata")
        let url=sheet!.getRow(row).getCell(1).toString()
    let username= sheet!.getRow(row).getCell(2).toString()
    let password= sheet!.getRow(row).getCell(3).toString()
     await page.goto(url)
    await page.locator("#user-name").fill(username)
    await page.locator("#password").fill(password)
    await page.locator("#login-button").click()
    })
}
