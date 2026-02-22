import { z } from "zod"
export const loginSchema = z.object({
   email: z.string().email("Invalid email"),
   password: z.string().min(6, "Password must be at least 6 characters"),
   role: z.enum(["customer", "vendor"]),
 })

 export  type LoginSchema = z.infer<typeof loginSchema>