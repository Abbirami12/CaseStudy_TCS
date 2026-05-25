 import { test, expect } from '@playwright/test'
 import products from '../test-data/products.json'
    


test.describe('Validate DemoBlaze Site', ( ) => {

   test.beforeEach(async ({ page }) => {
        await page.goto('https://demoblaze.com/')
    })

    test('Add Product to Cart', async ({page}) =>    
    {

        for(const productName of products.products)
        {
        await page.getByRole('link', { name: 'Home (current)' }).click();
        await page.getByRole('link', { name: productName }).click();
        await page.locator('#tbodyid').click();

        await page.getByRole('link', { name: 'Add to cart' }).click();
        await page.screenshot({path:`screenshots/'AddProduct_'${productName}.png`, fullPage:true})
                page.once('dialog', dialog => {
                    console.log(`Dialog message: ${dialog.message()}`);
                    dialog.dismiss().catch(() => { });
                });

        }
       
    })

  test('Place an Order', async ({page}) => {   
    {
        await page.getByRole('link', { name: 'Home (current)' }).click();
        await page.getByRole('link', { name: 'Cart', exact: true }).click();
        await page.locator('button.btn-success', { hasText: 'Place Order'}).click()


        await page.locator('#name').fill('Abbirami')
        await page.locator('#country').fill('India')
        await page.locator('#city').fill('Chennai')
        await page.locator('#card').fill('30000000')
        await page.locator('#month').fill('10')
        await page.locator('#year').fill('2026')

        await page.locator('button', { hasText: 'Purchase'}).click()
        const successMsg = page.locator('.sweet-alert')

        await expect(successMsg).toBeVisible()
        await expect(successMsg).toContainText('Thank you for your purchase')

        await page.locator('.confirm').click()
        await page.waitForTimeout(3000)

      // await page.getByRole('link', { name: 'Cart', exact: true }).click();
    }
    })

   test('Delete Cart items', async ({page}) => {   
    {
        for(const productName of products.products)
        {
        await page.getByRole('link', { name: 'Home (current)' }).click();
        await page.waitForTimeout(1000)
        await page.getByRole('link', { name: productName }).click();
            
        await page.locator('#tbodyid').click();

        await page.getByRole('link', { name: 'Add to cart' }).click();
          
                page.once('dialog', dialog => {
                    console.log(`Dialog message: ${dialog.message()}`);
                    dialog.dismiss().catch(() => { });
                });
           
           await page.getByRole('link', { name: 'Cart', exact: true }).click();
            
          const row = page.locator('#tbodyid tr', { hasText: productName })
        await expect(row).toBeVisible() 
           
         await row.locator('a:has-text("Delete")').click()
          await expect(row).toHaveCount(0)

        }
  
       
        

    }
    })


})

    
    