import {expect, test} from "@playwright/test"
test("Edit Lead",async({page})=>{


await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.getByRole("textbox",{name:"Username"}).fill("Demosalesmanager");
    await page.getByLabel("Password").fill("crmsfa");
    await page.getByRole("button",{name:"Login"}).click();
    await page.getByText("CRM/SFA",{exact:true}).click();
    await page.getByText("Leads",{exact:true}).click();
    await page.getByRole("link",{name:"Find Leads"}).click();
    await page.getByRole("textbox",{name:"First name:"}).fill("Arjun");
    await page.getByRole("button",{name:"Find Leads"}).click();
    await page.locator("//a[text()='Arjun']").first().click();
    const viewLeadHeading = page.locator("#sectionHeaderTitle_leads");
    await expect(viewLeadHeading).toHaveText("View Lead");
    await page.locator("//a[text()='Edit']").click();
    const editLeadHeading = page.locator("#sectionHeaderTitle_leads");
    await expect(editLeadHeading).toHaveText("Edit Lead");
    await page.locator("#updateLeadForm_companyName").fill("TestleafCompany_Updated");
    await page.locator("#updateLeadForm_firstName").fill("Arjun Kumar");
    await page.locator("#updateLeadForm_lastName").fill("Automation");
    await page.locator("#updateLeadForm_industryEnumId").selectOption({value:"IND_SOFTWARE"});
    await page.locator("#addDataSourceForm_dataSourceId").selectOption({value:"LEAD_PARTNER"});
    //await page.locator("//*[@id='addDataSourceForm']//input[@value='Add']").click(); // //select[@id='addDataSourceForm_dataSourceId']/ancestor::tr/following-sibling::tr/td[contains(@id,'ext')]/input[@value='Add']
    await page.locator("//input[@name ='submitButton' and @value='Update']").click({button:"left",force:true,scroll:"auto"});
    await page.waitForTimeout(5000);








})