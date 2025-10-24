"use server";

import * as z from "zod";
import { formSchema } from "@/lib/schemas";

export async function handleFormSubmit(data: z.infer<typeof formSchema>) {
  console.log("New contact form submission:", data);
  // Here you would typically send an email or save to a database.
}
