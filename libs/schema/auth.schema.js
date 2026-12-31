import * as z from 'zod'
import { userSchema } from './user.schema.js'

const loginSchema = z.object({
    email:z.email({
      error: (data) =>
        data.input ? "Invalid email adress" : "Email  is required",
    }),
    password:z.string({error:"Please input your"})
})


const registerSchema = userSchema

export {loginSchema,registerSchema}