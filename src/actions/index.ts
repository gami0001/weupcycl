import { defineAction, ActionError } from "astro:actions";
import { z } from "astro/zod";
import { postData } from "../lib/supabase.js";

export const server = {
  contact: defineAction({
    accept: "form",

    input: z.object({
      name: z.string({ error: "Indtast dit navn" }).trim().min(1, "Indtast dit navn"),

      company: z.string({ error: "Indtast virksomhedens navn" }).trim().min(1, "Indtast virksomhedens navn"),

      email: z.string({ error: "Indtast din e-mailadresse" }).trim().min(1, "Indtast din e-mailadresse").email("Indtast en gyldig e-mailadresse"),

      phone: z.string().nullish(),

      message: z.string({ error: "Indtast en besked" }).trim().min(1, "Indtast en besked"),

      customer_type: z.enum(["aftager", "supplier"]),
    }),

    handler: async (input) => {
      try {
        await postData("contact_messages", input);

        return {
          success: "Tak for din henvendelse! Vi vender tilbage hurtigst muligt.",
        };
      } catch {
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Din henvendelse kunne ikke sendes. Prøv igen senere.",
        });
      }
    },
  }),

  newsletter: defineAction({
    accept: "form",

    input: z.object({
      email: z.string({ error: "Indtast din e-mailadresse" }).trim().min(1, "Indtast din e-mailadresse").email("Indtast en gyldig e-mailadresse").toLowerCase(),

      customer_type: z.enum(["aftager", "supplier"]),
    }),

    handler: async (input) => {
      try {
        await postData("newsletter_subscribers", {
          email: input.email,
          customer_type: input.customer_type,
          consent: true,
        });

        return {
          success: "Tak for din tilmelding til nyhedsbrevet!",
        };
      } catch {
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Din tilmelding kunne ikke gennemføres. Prøv igen senere.",
        });
      }
    },
  }),
};
