import React from 'react'
import countryData from '../api/countrData.json'

const About = () => {
    console.log(countryData)
    return (
        <section className='section-about container'>
            <h2 className='container-title'>
                Here are the Intresting Facts
                <br />
                We're peoud of
            </h2>

            <div className="gradient-cards">
                {countryData.map(({ capital, countryName, id, interestingFact, population }) => (
                    <div key={id} className="card">
                        <div className="container-card  bg-blue-box">
                            <p className="card-title">{countryName}</p>
                            <p>
                                <span className="card-description">Capital:</span>
                                {capital}
                            </p>
                            <p>
                                <span className="card-description">Population:</span>
                                {population}
                            </p>
                            <p>
                                <span className="card-description">Intresting Facts:</span>
                                {interestingFact}
                            </p>

                        </div>
                    </div>
                ))}

            </div>

        </section>
    )
}

export default About