"use server";

import { revalidatePath } from "next/cache";
import { createMiniFarmInterest, updateMiniFarmInterest } from "@/lib/mini-farm-interests-db";
import { validateMiniFarmInterest } from "@/lib/mini-farm-interests";
import type { FormState } from "@/lib/partners";

export async function submitInterest(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = validateMiniFarmInterest(formData);
  if ("error" in result) return { status: "error", message: result.error };

  try {
    await createMiniFarmInterest(result.data);
  } catch (error) {
    console.error("Could not save Mini-Farm interest:", error);
    return { status: "error", message: "We could not save your information. Please try again later." };
  }

  revalidatePath("/client-dashboard");
  return { status: "success", message: "Thank you for your interest in a Mini-Farm." };
}

export async function editInterest(
  id: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = validateMiniFarmInterest(formData);
  if ("error" in result) return { status: "error", message: result.error };

  let updated: boolean;
  try {
    updated = await updateMiniFarmInterest(id, result.data);
  } catch (error) {
    console.error("Could not update Mini-Farm interest:", error);
    return { status: "error", message: "Changes could not be saved. Please try again later." };
  }
  if (!updated) return { status: "error", message: "This client no longer exists." };
  revalidatePath("/client-dashboard");
  revalidatePath(`/client-dashboard/${id}`);
  return { status: "success", message: "Client information saved." };
}
