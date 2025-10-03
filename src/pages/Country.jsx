import React, { useEffect, useTransition, useState } from 'react'
import { getCountryData } from '../api/postApi'
import Loader from '../components/UI/Loader'
import CountryCard from '../components/layouts/CountryCard'
import SearchFilter from '../components/UI/SearchFilter'


const Country = () => {
    const [isPending, startTransition] = useTransition()
    const [countries, setCountries] = useState([])
    const [search, setSearch] = useState()
    const [filter, setFilter] = useState()

    useEffect(() => {
        startTransition(async () => {
            const res = await getCountryData();
            // console.log(res)
            setCountries(res.data)
        })
    }, [])

    // console.log(countries)

    if (isPending) return <Loader />

    return (
        <section className='country-section'>
            <SearchFilter
                search={search}
                setSearch={setSearch}
                filter={filter}
                setFilter={setFilter} />
            <ul className='grid grid-four-cols'>
                {
                    countries.map((curCountry, index) => (
                        <CountryCard country={curCountry} key={index} />
                    ))
                }
            </ul>
        </section>
    )
}

export default Country