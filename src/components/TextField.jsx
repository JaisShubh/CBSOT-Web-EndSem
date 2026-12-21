import React from 'react';

export default function TextField({ label, type = 'text' }) {
  return <input type={type} aria-label={label} />
}
