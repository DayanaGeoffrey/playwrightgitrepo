import {expect, test} from "@playwright/test"
import path from "path"
test("fileupload",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    /*from local system- single file upload */
    // await page.locator("#singleFileInput").setInputFiles("C:/Users/DAYANA E/Downloads/Frame.pdf")
    // await page.locator("//button[text()='Upload Single File']").click()
    // await expect(page.locator("#singleFileStatus")).toContainText("Frame.pdf")

   

    /*from local system- multiple file upload */
    // await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/DAYANA E/Downloads/Frame.pdf","C:/Users/DAYANA E/Downloads/Dialogs.pdf"])
    //  await page.locator("//button[text()='Upload Multiple Files']").click()
    //  await expect(page.locator("#multipleFilesStatus")).toContainText(/Frame\.pdf[\s\S]*Dialogs\.pdf/)


    /*From project -single file */
    // await page.locator("#singleFileInput").setInputFiles([path.join(__dirname,"../upload/firsttxt.txt")])
    // await page.locator("//button[text()='Upload Single File']").click()
    // await expect(page.locator("#singleFileStatus")).toContainText("firsttxt.txt")

    /*From project -multiple file */
     await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname,"../upload/firsttxt.txt"),path.join(__dirname,"../upload/secondtxt.txt")])
    await page.locator("//button[text()='Upload Multiple Files']").click()
    await expect(page.locator("#multipleFilesStatus")).toContainText(/firsttxt\.txt[\s\S]*secondtxt\.txt/)
    await page.waitForTimeout(3000)




})