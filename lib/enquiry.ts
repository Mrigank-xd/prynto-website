import { z } from "zod";
import { audiences } from "@/lib/audiences";

const isEmail = (value: string) => z.email().safeParse(value).success;
const isPhone = (value: string) =>
  /^\+?[\d\s()-]+$/.test(value) && /^\d{10,15}$/.test(value.replace(/\D/g, ""));

export const enquirySchema = z.object({
  name: z.string("Enter your name.").trim().min(1, "Enter your name.").max(100, "Use 100 characters or fewer."),
  audience: z.enum(audiences, "Choose an option."),
  contact: z
    .string("Enter a phone number or email address.")
    .trim()
    .max(200, "Use 200 characters or fewer.")
    .refine((v) => isEmail(v) || isPhone(v), "Enter a valid phone number (10 digits or more) or email address."),
});
