import {test} from "@playwright/test"

test("Lauch",async({page}) => {

    let priceAmt = [ ]

    await page.goto("https://www.saucedemo.com/")

    await page.getByRole('textbox',{name: "Username"}).fill("standard_user")
    await page.getByRole('textbox',{name: "Password"}).fill("secret_sauce")
    await page.getByRole('button',{name: "Login"}).click()

    await page.getByRole('combobox',{name: "Sort products"}).selectOption({value : "za"})
    //await page.waitForTimeout(5000)
    let price = page.locator('//div[@class="inventory_item_price"]')
    let count = await price.count()
    
    //console.log();
    
    for(let i = 0;i<count;i++){

      const PriceValue = await page.locator('//div[@class="inventory_item_price"]').nth(i).innerText()
        let PriceValue1 = PriceValue.replace("$","")
        console.log(PriceValue1,"PriceValue");
        
      priceAmt.push(PriceValue1)
        
    }
    console.log("amt",priceAmt);
    
   priceAmt.sort((a,b)=>(a-b))

   console.log("priceAmt",priceAmt);
   

    for(let j=0;j<6;j++){
       let valueOfPrice = await page.locator('//div[@class="inventory_item_price"]').nth(j).innerText()
       let nameOfProduct = await page.locator('//div[@class="inventory_item_name "]').nth(j).innerText()
        console.log(`The value is ${valueOfPrice} & The name of Product is ${nameOfProduct}`)

    }


})