import * as z from 'zod'

const productSchema = z.object({

    name: z.string({ error: "product name is required" }).check(z.minLength(3), z.maxLength(30)).trim(),
    brand: z.string().optional(),
    category: z.string({ error: "product category is required" }),
    price: z.number({ error: (data) => data.input? "price must be number" : "Price is required" }).min(1).max(9999999),
    stock: z.number().min(1).optional(),
    description: z.string().trim().optional(),
    imgUrls: z.array(z.string().trim()).optional(),

});

export { productSchema }