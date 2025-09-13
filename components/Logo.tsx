import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Logo = () => {
  return (
    <Link href={'/'} className='flex items-center gap-2 mr-3 md:mr-0 bg-transparent'>
        <Image src={'/logo.png'} width={40} height={40} alt='brand'/>
    </Link>
  )
}

export default Logo