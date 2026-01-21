const {test, expect} = require ('@playwright/test')

test.only('Client app login', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    const name = "Komal";
    const email = "padariakomal@gmail.com";
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill("Admin@123")
    await page.locator('[value="Login"]').click();

   
    //get titles
    await page.locator('.card-body b').first().waitFor();  // wait to load atelast one card so then we can get all titles
    const titles = await page.locator('.card-body');
    console.log(titles)
    const count = await titles.count();
    console.log(count);
    const buyproduct = "ADIDAS ORIGINAL";
    //find product and add product to cart
 
    for(let i=0; i <= count ; i++){
        if (await titles.nth(i).locator('b').textContent() === buyproduct){
            //await titles.nth(i).locator('text = Add To Cart').click();
            //await titles.nth(i).locator(':text("Add To Cart")').click();
            await titles.nth(i).getByText('Add To Cart').click();
            break;

        }
    }

    //assert for toast
   // await expect(page.locator('.toast-container').isVisible());
    //go to cart    
    await page.locator('[routerlink *="cart"]').click();

    //assert the product name
    await page.locator('.cartSection').first().waitFor();
    expect(await page.locator(':text("ADIDAS ORIGINAL")').isVisible()).toBeTruthy();
    
    //checkout
    await page.locator('button:has-text("Checkout")').click();
    await page.locator('.small input').first().fill("123");
    await page.locator('.field input.txt').nth(2).fill(name);
    //await page.locator('.small input').last().fill("rahulshettyacademy");
    await page.locator('[type="submit"]').click();
   

    //Chck email
    expect (await page.locator('.user__name label')).toHaveText(email);

    //select Country
    await page.locator('[placeholder="Select Country"]').pressSequentially("ind",{delay :150});
    const countres = await page.locator('.ta-results');
    await countres.waitFor();
    const coutriescount = await countres.locator("button").count();
    console.log(coutriescount);

    for (let i = 0; i< coutriescount ; i++){
        const selectedcountry = await countres.locator("button").nth(i).textContent();
        console.log(selectedcountry);
        if (selectedcountry === " India"){    
            await countres.locator("button").nth(i).click();
            break;
        }
    }
    //await page.pause();
    console.log(await page.locator('[placeholder="Select Country"]').inputValue());
    //place order
    
     await page.locator('.action__submit').click();
    await expect (page.locator('.hero-primary')).toHaveText(" Thankyou for the order.");
    const orderid = await page.locator('label.ng-star-inserted').textContent();
    console.log(orderid);

    await page.locator('button[routerlink *="myorders"]').click();
    await page.locator('tbody').waitFor();
    const rows = await page.locator('tbody tr');
    let pid; 
    
    for(let j =0; j<await rows.count(); j++){
        pid = await rows.nth(j).locator("th").textContent();
        console.log(pid);
        if(orderid.includes(pid)){
            await rows.nth(j).locator('.btn-primary').click();
            //await rows.nth(j).locator('button'.first().click();
            return pid;
        }
    }

    await expect (page.locator('.-main')).toContainText(pid);
    const orderdetailid = page.locator('.-main').textContent();
    await expect (orderid.includes(orderdetailid)).toBeTruthy();

    
})