"use client";
import AddToCart from '@/CartActions/AddToCart.action';
import { Button } from '@/components/ui/button';
import React, { useContext } from 'react';
import { toast } from 'sonner';
import { CartContext } from '@/context/CartContext';

export default function AddBtn({ id }: { id: string }) {
  const context = useContext(CartContext);

  if (!context) return null;

  const { setnumberOfCartItem } = context; // ✅ إزالة المتغير غير المستخدم numberOfCartItem

  async function CheckAddToCart(id: string) {
    const res = await AddToCart(id); // ✅ استخدمنا const بدل let
    console.log(res);

    if (res.status === "success") {
      toast.success("Product added to cart", { position: 'top-center', duration: 2000 });
      setnumberOfCartItem(prev => prev + 1);
    } else {
      toast.error(res.message, { position: 'top-center', duration: 2000 });
    }
  }

  return (
    <Button onClick={() => CheckAddToCart(id)} className='cursor-pointer w-full'>
      <i className="fa-solid fa-cart-shopping"></i> Add To Cart
    </Button>
  );
}
