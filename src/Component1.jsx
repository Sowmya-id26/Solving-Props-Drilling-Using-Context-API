import React from 'react'
import { AppContext } from './Context'
import { Component2 } from './Component2'

export const Component1 = () => {
    const values={
        a: "apple",
        b:"ball",
        c:"cat",
        d:"dog",
        e:"eat",
        f:"fish"

    };
  return (
    <AppContext.Provider value={values}>
        <Component2/>
    </AppContext.Provider>
  )
}
