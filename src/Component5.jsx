import React, { useCallback, useContext } from 'react'
import { AppContext } from './Context'
import{ Component6} from './Component6'

export const Component5 = () => {
    const {f}=useContext(AppContext)
  return (
   <div>
     <h4>{f}</h4>
     <Component6/>
   </div>

  )
}
