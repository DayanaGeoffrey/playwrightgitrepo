import { Locator, Page } from "@playwright/test";

class Register{
    page:Page;
    FirstName:Locator;
    LastName: Locator;
    Email:Locator;
    MaleRadio: Locator;
    FemaleRadio: Locator;
    OtherRadio:Locator;
    Mobile: Locator;
    Dob:Locator;
    Year: Locator;
    Month:Locator;
    Date:Locator;
    Subject:Locator;
    Sportscheck:Locator;
    Readingcheck:Locator;
    Musiccheck:Locator;
    Uploadfile:Locator;
    CurrentAddress:Locator;
    State:Locator;
    City:Locator;
    Submit:Locator;
    constructor(page:Page){
        this.page=page
        this.FirstName=page.locator("#firstName")
        this.LastName=page.locator("#lastName")
        this.Email=page.locator("#userEmail")
        this.MaleRadio=page.locator("#gender-radio-1")
        this.FemaleRadio=page.locator("#gender-radio-2")
        this.OtherRadio=page.locator("#gender-radio-3")
        this.Mobile=page.locator("#userNumber")
        this.Dob=page.locator(".react-datepicker-wrapper")
        this.Year=page.locator(".react-datepicker__year-select")
        this.Month=page.locator(".react-datepicker__month-select")
        this.Date=page.locator(".react-datepicker__day")
        this.Subject=page.locator("#subjectsInput")
        this.Sportscheck=page.locator("hobbies-checkbox-1")
        this.Readingcheck=page.locator("#hobbies-checkbox-2")
        this.Musiccheck=page.locator("#hobbies-checkbox-3")
        this.Uploadfile=page.locator("#uploadPicture")
        this.CurrentAddress=page.locator("#currentAddress")
        this.State=page.locator("#state")
        this.City=page.locator("#city")
        this.Submit=page.locator("#submit")
    }
    async launchurl(url:string){
        await this.page.goto(url)
    }
            async enterdetails(firstname:string,lastname:string,email:string){
                await this.FirstName.fill(firstname)
                await this.LastName.fill(lastname)
                await this.Email.fill(email)
            }
        async genderdetails(gender:string){
            if(gender==="Male"){
              await  this.MaleRadio.click()
            }
            else if(gender==="Female"){
                this.FemaleRadio.click()
            }
            else if(gender==="Other"){
                this.OtherRadio.click()
            }
                
            
        }  
    }
