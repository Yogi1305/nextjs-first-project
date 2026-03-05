import Link from 'next/link'
import React from 'react'

const User = () => {
  return (
    <div>
      <Link href={`/user/${1}`}>user</Link>
    </div>
  )
}

export default User