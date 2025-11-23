import React from 'react'

const Button = ({ text = 'Button', bgcolor = 'bg-gray-800', textcolor = 'text-white', className = '', ...props }) => {
  const base = `px-4 py-2 rounded ${bgcolor} ${textcolor} ${className}`
  return (
    <button className={base} {...props}>
      {text}
    </button>
  )
}

export default Button
