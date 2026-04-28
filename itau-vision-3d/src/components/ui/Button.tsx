import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { children?: React.ReactNode }

const Button: React.FC<Props> = ({children, ...rest}) => {
  return (
    <button {...rest} style={{padding: '0.6rem 1rem', borderRadius: 6, border: 0, background: '#0ea5a4', color: '#fff'}}>
      {children}
    </button>
  )
}

export default Button
