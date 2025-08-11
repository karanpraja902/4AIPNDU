"use client"
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import { Shield } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { Button } from './ui/button'
import { usePathname } from 'next/navigation'
const Header=()=> {
  const pathname=usePathname();
  const isHomepage= pathname==='/' ;

  return (
    <div className={`flex justify-between items-center ${isHomepage?"bg-blue-50":"bg-white border-b border-blue-50"}`}>
<Link href='/' className='flex items-center justify-between'>
<Shield className='w-6 h-6 mr-2'/>
  <h1 className='text-2xl font-bold'>Expenser</h1>
</Link>      
<div className='flex items-center space-x-4'>
  <SignedIn>
    <Link href='/receipts'>
    <Button variant='outline'>My Receipts</Button>
    </Link>
    <Link href='/manage-plan'>
    <Button >Manage Plan</Button>
    </Link>


<UserButton/>
    </SignedIn> 
    <SignedOut>
      <SignInButton>
        <Button>Log in</Button>
      </SignInButton>
    </SignedOut> 
</div>
    </div>
  )
}

export default Header;