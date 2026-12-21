import { imagePath } from '../images';
import React, { useState } from 'react';

export default function Navigation() {
  const [open, setOpen] = useState(false)
  return (
    <nav onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <button className="toggle" aria-label="Menu" aria-expanded={open}
        onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
      <div className={open ? 'menu open' : 'menu'} onClick={e => {
        if (e.target.closest('a')) setOpen(false)
      }}>
        {['Home','About','Services','Portfolio','Team'].map(label =>
          <a key={label} href={'#' + label.toLowerCase()}>{label}</a>
        )}
        <a href="#">Pricing</a>
        <div className="drop">
          <button>Drop Down <img width="12" src={imagePath('chevron-down.svg')} alt="" /></button>
          <div className="submenu">
            <a href="#">Drop Down 1</a>
            <div className="drop">
              <button>Deep Drop Down ▾</button>
              <div className="submenu">
                {[1,2,3,4,5].map(n => <a key={n} href="#">Dropdown1</a>)}
              </div>
            </div>
            <a href="#">Drop Down 2</a>
            <a href="#">Drop Down 3</a>
          </div>
        </div>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  )
}
