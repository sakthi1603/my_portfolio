import React, { Children } from 'react'

export const Button = ({children}) => {
  return (
    <button className='px-4 py-1 rounded-xl  bg-emerald-500   text-white   hover:opacity-60'>{children}</button>
  )
}
