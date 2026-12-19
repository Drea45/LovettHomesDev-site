"use server";

import { revalidatePath } from "next/cache";
import { createPartner, updatePartner } from "@/lib/partners-db";
import { validatePartner, type FormState } from "@/lib/partners";

export async function submitPartner(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = validatePartner(formData);
  if ("error" in result) return { status: "error", message: result.error };

  try {
    await createPartner(result.data);
  } catch (error) {
    console.error("Could not save contractor submission:", error);
    return { status: "error", message: "We could not save your information. Please try again later." };
  }
  revalidatePath("/partners-dashboard");
  return { status: "success", message: "Thank you. Your information has been submitted." };
}

export async function editPartner(
  id: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = validatePartner(formData);
  if ("error" in result) return { status: "error", message: result.error };

  let updated: boolean;
  try {
    updated = await updatePartner(id, result.data);
  } catch (error) {
    console.error("Could not update contractor:", error);
    return { status: "error", message: "Changes could not be saved. Please try again later." };
  }
  if (!updated) return { status: "error", message: "This partner no longer exists." };
  revalidatePath("/partners-dashboard");
  revalidatePath(`/partners-dashboard/${id}`);
  return { status: "success", message: "Partner information saved." };
}
