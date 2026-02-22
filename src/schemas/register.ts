import { z } from "zod"

export const registerSchema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    role: z.enum(["customer", "vendor"], {
      required_error: "You need to select a role",
    }),
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    shopName: z.string().optional(),
    address: z.string().optional(),
    ecomRecord: z
    .any()
    .optional(),
  
  taxId: z
    .any()
    .optional(),
    bankName: z.string().optional(),
    accountNumber: z.string().optional(),
    phone : z.string().optional(),
  }).superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        path: ["confirmPassword"],
        code: z.ZodIssueCode.custom,
        message: "Passwords do not match",
      });
    }
    if (data.role === "vendor") {
      if (!data.shopName) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Shop name is required",
          path: ["shopName"],
        })
      }
      if (!data.phone) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Phone number is required",
          path: ["phone"],
        })
      }
    }
  })
  
export  type RegisterSchema = z.infer<typeof registerSchema>