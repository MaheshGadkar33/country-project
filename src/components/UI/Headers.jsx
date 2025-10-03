import React from 'react'
import { NavLink } from 'react-router-dom'

const Headers = () => {
    return (
        <div>
            <header>
                <div className="container">
                    <div className="grid navbar-grid">
                        <div className="logo">
                            <NavLink to='/'>

                                <h1>WordAtlas</h1>
                            </NavLink>
                        </div>

                        <nav>
                            <ul>
                                <li>
                                    <NavLink to='/'>Home</NavLink>
                                </li>
                                <li>
                                    <NavLink to='/about'>About</NavLink>
                                </li>
                                <li>
                                    <NavLink to='/country'>Country</NavLink>
                                </li>
                                <li>
                                    <NavLink to='/contact'>Contact</NavLink>
                                </li>
                                <li>
                                    <NavLink to='/'></NavLink>
                                </li>

                            </ul>
                        </nav>
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Headers