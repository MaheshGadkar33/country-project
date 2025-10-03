import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";

const HeroSection = () => {
    return (
        <main className='hero-section main'>
            <div className="container grid grid-two-cols">
                <div className="hero-content">
                    <h1 className='heading-xl'>
                        Explore the world,One country at a time
                    </h1>
                    <p className='paragraph'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci est saepe numquam ratione, excepturi totam, a dignissimos quae ducimus itaque blanditiis, at voluptatum. Repellat asperiores maiores amet quo eveniet fuga.
                    </p>
                    <button className='btn btn-darken btn-inline bg-white-box'>start exploring <FaLongArrowAltRight />
                    </button>
                </div>
                <div className="hero-image">
                    <img src="/images/world.png" alt="world image" className='banner-image' />
                </div>
            </div>
        </main>
    )
}

export default HeroSection