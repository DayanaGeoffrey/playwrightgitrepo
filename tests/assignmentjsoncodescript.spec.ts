import test from "@playwright/test"
import data from "./testdata/assignment.json"

test.only("assignmentques",async({page})=>{
    let URL = data.urlnew
    let FirstName = data.firstname
    let LastName = data.lastname
    let Email = data.email
    let Gender = data.gender
    let Mobile = data.mobilenumber
    
    let Subjects = data.subjects
    let hobbies = data.Hobbies
    let Picture = data.file
    let Address = data.currentaddress
    let StateandCity = data.State
    let City = data.city

    await page.goto(URL)
    await page.locator("#firstName").fill(FirstName)
    await page.locator("#lastName").fill(LastName)
    await page.locator("#userEmail").fill(Email)
    await page.getByText(data.gender,{exact: true}).click()
    await page.locator("#userNumber").fill(Mobile)
    await page.locator("#dateOfBirthInput").click()
    await page.locator(".react-datepicker__month-select").selectOption({ label: data.month })
    await page.locator(".react-datepicker__year-select").selectOption({label: data.year})
    await page.getByText(data.date{ exact: true }).click()
    await page.locator("#subjectsInput").fill(Subjects)
    await page.locator("//label[text()='Hobbies']").selectOption(hobbies)
    await page.locator("#uploadPicture").setInputFiles(Picture)
    await page.locator("#currentAddress").fill(Address)
    await page.locator("//div[text()='Select State']").click()

    await page.waitForTimeout(2000)
})