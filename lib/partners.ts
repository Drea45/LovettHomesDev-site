export type PartnerInput = {
  companyName: string;
  representativeName: string;
  email: string;
  phone: string;
  website: string;
  skillsets: string;
  partnershipInterest: string;
};

export type Partner = PartnerInput & {
  id: string;
  createdAt: string;
};

export type FormState = {
  status: "idle" | "error" | "success";
  message: string;
};

export const initialFormState: FormState = { status: "idle", message: "" };

export function validatePartner(formData: FormData):
  | { data: PartnerInput }
  | { error: string } {
  const fields = [
    "companyName",
    "representativeName",
    "email",
    "phone",
    "website",
    "skillsets",
    "partnershipInterest",
  ] as const;
  const values = fields.map((field) => formData.get(field));

  if (values.some((value) => typeof value !== "string")) {
    return { error: "Please complete all required fields." };
  }

  const [companyName, representativeName, email, phone, website, skillsets, partnershipInterest] =
    values.map((value) => String(value).trim());

  if (!companyName || !representativeName || !email || !phone || !skillsets || !partnershipInterest) {
    return { error: "Please complete all required fields." };
  }

  if ([companyName, representativeName, email, phone, website].some((value) => value.length > 255) ||
      skillsets.length > 10000 || partnershipInterest.length > 10000) {
    return { error: "One or more fields exceed the allowed length." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  if (website) {
    try {
      const url = new URL(website);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        return { error: "Website must start with http:// or https://." };
      }
    } catch {
      return { error: "Please enter a valid website URL." };
    }
  }

  return {
    data: { companyName, representativeName, email, phone, website, skillsets, partnershipInterest },
  };
}
