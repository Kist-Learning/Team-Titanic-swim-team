import * as z from "zod";
import { passRegex } from "../../constants/regex.js";
import {  ROLE_CUSTOMER, ROLE_MERCHANT,ROLE_ADMIN} from "../../constants/roles.js";
const addressSchema = z.object(
  {
    city: z.string({ error: "City name is required" }).trim(),
    province: z.string().trim().optional(),
  },
  { error: "Address is required" },
);
const userSchema = z.object({
  name: z
    .string({ error: "User name is required" })
    .trim()
    .check(z.minLength(3), z.maxLength(30)),
  email: z
    .email({
      error: (data) =>
        data.input ? "Invalid email adress" : "Email  is required",
    })
    .trim()
    .check(z.minLength(5), z.maxLength(40), z.lowercase()),
  password: z
    .string({ error: "Password is required" })
    .trim()
    .check(
      z.minLength(6),
      z.maxLength(50),
      z.regex(passRegex, {
        error:
          "password must contain uppercase lowercase numbers or special characters,length must be greater than 6",
      }),
    ),
  roles: z.array(z.enum([ROLE_CUSTOMER,ROLE_MERCHANT,ROLE_ADMIN])).optional(),
  phone: z.string({ error: "Phone number is required" }).trim(),
  address: addressSchema,
  IsActive: z.boolean().optional(),
});

export { userSchema };
