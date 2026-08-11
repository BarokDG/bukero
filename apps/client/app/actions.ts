"use server";

import { SECRET_TAG } from "@/lib/cacheTags";
import { updateTag } from "next/cache";

import { CronExpressionParser } from "cron-parser";
import { z } from "zod";

const cronSchema = z.string().refine(
  (value) => {
    try {
      CronExpressionParser.parse(value);
      return true;
    } catch {
      return false;
    }
  },
  {
    message: "Invalid cron expression",
  },
);

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  value: z.string().min(1, "Value is required"),
  description: z.string().optional(),
  cron: cronSchema,
});

export async function createSecret(initialState: any, data: FormData) {
  const parsedData = schema.safeParse({
    name: data.get("name"),
    value: data.get("secret"),
    description: data.get("description"),
    cron: data.get("cron"),
  });

  if (!parsedData.success) {
    throw new Error("Invalid form data");
  }

  const response = await fetch(`${process.env.API_URL}/secrets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(parsedData.data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error("Error creating secret:", errorData);
    throw new Error("Failed to create secret");
  }

  updateTag(SECRET_TAG);

  return response.json();
}
