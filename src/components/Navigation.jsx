import React from "react";

const links = [
    ['Home', '#home']
    ['About', '#about']
    ['Services', '#services']
    ['Portfolio']
    ['Team', '#team']
    ['Pricing']
    ['Drop Down']
    ['Contact', '#contact']
]

export default function Navigation() {
    return (
        <nav>
            {links.map(([label, href])=> (
                <a key={label} href={href}>
                    {label}
                    {label === 'Drop Down' && <span className="chevron" aria-hidden="true" />}
                </a>
            ))}
        </nav>
    )
}