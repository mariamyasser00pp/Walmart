"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import React, { useContext, useState } from 'react'
import { signOut, useSession } from "next-auth/react"
import { ShoppingCart, Heart, Menu, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { CartContext } from '@/context/CartContext';

export default function Navbar() {
  // const { numberOfCartItem } = useContext(CartContext)!
  const { data: session } = useSession()
  const path = usePathname()
  const [isOpen, setIsOpen] = useState(false);

   const context = useContext(CartContext);
  
    if (!context) throw new Error ("Not Exits") 
  
    const { numberOfCartItem} = context;
  function logout() {
    signOut({ callbackUrl: "/login" })
  }

  return (
    <nav className=' bg-pink-600 text-white relative'>
      <div className='container w-full lg:w-[80%] mx-auto p-4 flex justify-between items-center'>
        
        {/* Logo - left */}
        <div className='font-bold text-2xl flex items-center gap-2 z-50'>
          <Link href="/"> <i className="fa-solid fa-cart-shopping"></i> Walmart</Link>
        </div>

        {/* Center links */}
        <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block'>
          <ul className='flex gap-6'>
            <li><Link className={path === "/" ? "font-bold underline" : ""} href="/">Home</Link></li>
            {session && (<li><Link className={path === "/cart" ? "font-bold underline" : ""} href="/cart">Cart</Link></li>)}
            <li><Link className={path === "/products" ? "font-bold underline" : ""} href="/products">Products</Link></li>
            <li><Link className={path === "/catogories" ? "font-bold underline" : ""} href="/catogories">Catogories</Link></li>
            <li><Link className={path === "/brands" ? "font-bold underline" : ""} href="/brands">Brands</Link></li>
          </ul>
        </div>

        {/* Right side */}
        <div className='flex items-center gap-4 z-50'>
          {!session ? (
            <>
              <Link href="/register">Register</Link>
              <Link href="/login">Login</Link>
            </>
          ) : (
            <>
              <button className='relative'>
                {numberOfCartItem > 0 && (
                  <Badge variant="default" className='absolute top-[-10px] right-[-10px]'>{numberOfCartItem}</Badge>
                )}
                <ShoppingCart />
              </button>
              <button><Heart /></button>
              <span className='cursor-pointer' onClick={logout}>Signout</span>
              <span className=' font-bold capitalize'>Welcome {session?.user?.name}</span>
            </>
          )}
        </div>

        {/* Burger menu (mobile) */}
        <button className='lg:hidden text-white absolute right-4 top-5' onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className='lg:hidden bg-pink-700 p-4'>
          <ul className='flex flex-col gap-4'>
            <li><Link href="/">Home</Link></li>
            {session && (<li><Link href="/cart">Cart</Link></li>)}
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/catogories">Catogories</Link></li>
            <li><Link href="/brands">Brands</Link></li>
          </ul>
        </div>
      )}
    </nav>
  )
}
