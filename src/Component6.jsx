import React, { useContext } from 'react'
import { AppContext } from './Context'

export const Component6 = () => {
    const {e}=useContext(AppContext);
  return (
    <div>
        <h4>{e}</h4>
    </div>

  );
};
