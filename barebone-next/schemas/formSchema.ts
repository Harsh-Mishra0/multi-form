import { z } from "zod";

export const personalInfoSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email address" }),
  number: z
    .string()
    .min(1, { message: "Phone number is required" })
    .regex(/^\+?[0-9\s\-()]{7,20}$/, {
      message: "Invalid phone number format",
    }),
});
