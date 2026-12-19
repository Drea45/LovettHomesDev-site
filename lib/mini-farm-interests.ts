export type MiniFarmInterestInput = {
  name: string;
  email: string;
};

export type MiniFarmInterest = MiniFarmInterestInput & {
  id: string;
  createdAt: string;
};

export function validateMiniFarmInterest(formData: FormData):
  | { data: MiniFarmInterestInput }
  | { error: string } {
  const name = formData.get("name");
  const email = formData.get("email");

  if (typeof name !== "string" || typeof email !== "string" || !name.trim() || !email.trim()) {
    return { error: "Please enter your name and email address." };
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  if (trimmedName.length > 255 || trimmedEmail.length > 255 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return { error: "Please enter a valid name and email address (up to 255 characters each)." };
  }

  return { data: { name: trimmedName, email: trimmedEmail } };
}
