"use server";
import getMyToken from "@/getMyToken";

export default async function clearCart() {
  const token = await getMyToken();

  if (!token || typeof token !== "string") {
    throw new Error("Login First");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`, // ✅ صححت الـ header
    },
  });

  const payload = await res.json();
  return payload;
}
