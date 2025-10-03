import React from 'react'
import { SignedIn, SignedOut, UserButton, SignInButton } from '@clerk/nextjs';
import { Link } from 'lucide-react';
import Image from 'next/image';

const Header = () => {
  return (
    <header>
        <nav>
            <Link href='/'>
            <Image src="/logo.png" alt="Logo" width={150} height={50} 
              className='h-12 py-1 w-auto object-contain'
            />
            </Link>
        </nav>

       <SignedOut>
            <SignInButton />
        </SignedOut>
        <SignedIn>
            <UserButton />
        </SignedIn>
    </header>
        
    
  )
}

export default Header