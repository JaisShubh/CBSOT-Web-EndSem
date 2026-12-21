import React from 'react';
import TextField from './TextField';

export default function Newsletter() {
  return (
    <div className="subscribe">
      <TextField label="Enter your Email" type="email" />
      <button type="button">Subscribe</button>
    </div>
  )
}
