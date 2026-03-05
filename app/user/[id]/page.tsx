'use client'
import { useParams } from 'next/navigation'
import React from 'react'

const userdeatial
 = () => {
    console.log('userdeatial')
    const {id}= useParams()
    console.log(id)
  return (
    <div>userdeatial page {id}</div>

    
  )
}

export default userdeatial
