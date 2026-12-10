import test, { expect } from "@playwright/test"
import path from "path"
import fs from "fs"

test("file download",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("I am downloading a file dayana")
    let [downloadfile]= await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path());
    console.log(downloadfile.suggestedFilename());
    

    /*to store the file in download folder within the project */
    // let downloadfolder = "C:/Users/DAYANA E/OneDrive/Documents/Qspider/Playwright/Playwright_automation_code/downloadfolder"
    // let filename = downloadfile.suggestedFilename()
    // await downloadfile.saveAs(path.join(downloadfolder,filename))

 /*to store the file in download folder in local system storage */
    let downloadfolder="C:/Users/DAYANA E/Downloads/testdownload"
    let filename = downloadfile.suggestedFilename()
    await downloadfile.saveAs(path.join(downloadfolder,filename))

    /*to read the data */
    let file = path.join(downloadfolder,filename)
   let data= fs.readFileSync(file,'utf-8')
   await expect(data).toContain("I am downloading a file dayana")
})
