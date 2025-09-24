import React, { use, useState } from 'react';
import Country from './Country';
import './countries.css'

const Countries = ({countriesPromise}) => {
    const countryData =use(countriesPromise)
    const country = countryData.countries;
    const [visitedCountries, setVisitedCountries] = useState([])
    const [visitedFlag, setVisitedFlag] = useState([])


    const handleVisitedCountries = (country) =>{
        const TotalCountryVisited = [...visitedCountries, country]
        setVisitedCountries(TotalCountryVisited)
    }


    const handleVisitedFlag = (flag) =>{
        console.log(flag)
    const newVisitedFlag = [...visitedFlag, flag]
    setVisitedFlag(newVisitedFlag)
}


    return (
        <div >
            <h1>In The Countries: {country.length}</h1>
            <h3>Total Country Visited: {visitedCountries.length}</h3>
            <h3>Total Flag Visited: {visitedFlag.length}</h3>

            <div>
                {
                    visitedFlag.map(flag => <img src={flag} className='sml-image'></img>)
                }
            </div>

            <div className='countries'>
          {country.map(country => <Country key={country.cca3.cca3} handleVisitedFlag={handleVisitedFlag} country={country} handleVisitedCountries={handleVisitedCountries}></Country>)}
          </div>
        </div>
    );
};

export default Countries;