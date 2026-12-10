import test from "@playwright/test"
import excel from "exceljs"
import path from "path"


//  test("write data",async({page})=>{
//         let book=new excel.Workbook()
//         await book.xlsx.readFile(path.join(__dirname,"./testdata/data.xlsx"))
//         let sheet=book.getWorksheet("sheet1")
//         if(!sheet)
//         {
//             sheet = book.addWorksheet("sheet1")
//         }
//         sheet!.getRow(1).getCell(1).value="playwright"
//         await book.xlsx.writeFile(path.join(__dirname,"./testdata/data.xlsx"))
//     })


    test("write data back to excel from application",async({page})=>{
        let book=new excel.Workbook()
        await book.xlsx.readFile(path.join(__dirname,"./testdata/data.xlsx"))
        let sheet=book.getWorksheet("sheet2")
        if(!sheet)
        {
            sheet = book.addWorksheet("sheet2")
        }
        await page.goto("https://www.amazon.in/")
        await page.locator("#twotabsearchtextbox").fill("books")
        await page.locator("//div[@role='row']").first().waitFor()
        let data= await page.locator("//div[@role='row']").allTextContents()
        for(let i=0;i<= data.length;i++)
        {
            sheet!.getRow(i+1).getCell(1).value=data[i]
        }
        await book.xlsx.writeFile(path.join(__dirname,"./testdata/data.xlsx"))
    })