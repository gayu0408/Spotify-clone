"use client"
import React from 'react'

const page = () => {
  return (
    <div>
      <p>SUPABASE_URL: {process.env.NEXT_PUBLIC_SUPABASE_URL || 'Not loaded'}</p>
      <p>SUPABASE_KEY: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'Not loaded'}</p>
    </div>
  )
}

export default page