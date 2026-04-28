import React from 'react'

type Props = { children?: React.ReactNode }

const Card: React.FC<Props> = ({children}) => {
  return (
    <div style={{padding: 16, border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff'}}>
      {children}
    </div>
  )
}

export default Card
