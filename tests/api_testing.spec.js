import { test, expect } from '@playwright/test'
import { request } from 'node:http'

test("Get a list of products", async ({ request }) => {

    const response = await request.get("https://fakestoreapi.com/products")
    await expect(response.status()).toBe(200)
    const response_body = await response.json()
    console.log(response_body)





})
test("Add a new product", async ({ request }) => {
    const response = await request.post("https://fakestoreapi.com/products",{
       data:{

        title: 'New Product', 
        price: 29.99
       }
        
    }

    )
    await expect (response.status()).toBe(201)
    const response_body= await response.json()
    console.log(response_body)
    


})

test("Update an existing product", async ({ request }) => {
    const response = await request.put("https://fakestoreapi.com/products/1",{
       data:{

        title: 'Bag', 
        price: 100
       }
        
    }

    )
    await expect (response.status()).toBe(200)
    const response_body= await response.json()
    console.log(response_body)
    


})

test("Delete an exisiting product", async ({ request }) => {
    const response = await request.delete("https://fakestoreapi.com/products/2")
    await expect (response.status()).toBe(200)
    

})