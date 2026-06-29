import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email(),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  message: z.string().trim().min(1).max(2000),
});

export const quoteSchema = z.object({
  company: z.string().trim().max(200).optional().or(z.literal("")),
  name: z.string().trim().min(1).max(200),
  phone: z.string().trim().min(1).max(30),
  email: z.string().trim().email(),
  product: z.string().trim().max(200).optional().or(z.literal("")),
  quantity: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().min(1).max(2000),
});

export const orderItemSchema = z.object({
  slug: z.string().min(1),
  quantity: z.number().int().min(1).max(1000),
});

export const orderSchema = z.object({
  name: z.string().trim().min(1).max(200),
  phone: z.string().trim().min(1).max(30),
  email: z.string().trim().email(),
  address: z.string().trim().min(1).max(500),
  note: z.string().trim().max(1000).optional().or(z.literal("")),
  items: z.array(orderItemSchema).min(1),
});
