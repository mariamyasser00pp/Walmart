"use server";
import getMyToken from "@/getMyToken";

export default async function AddToCart(id: string) {
  try {
    const token = await getMyToken();

    if (!token || typeof token !== "string") {
      throw new Error("You must be logged in to add to cart");
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`, // ✅ إرسال التوكن بشكل صحيح
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId: id }),
    });

    const payload = await res.json();
    return payload;
  } catch (err) {
    return { status: "error", message: (err as Error).message };
  }
}
