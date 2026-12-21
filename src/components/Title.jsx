import React from 'react';

export default function Title({children,subtitle}){
  return <div className="heading"><h2>{children}</h2>{subtitle&&<p>{subtitle}</p>}</div>
}
