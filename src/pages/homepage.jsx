import React from 'react';
import Hero from '../components/hero';
import TrendingNews from '../components/trending';
import Categories from '../components/categories';
import SpecialEvents from '../components/specialevents';
import Insipirations from '../components/insipirations';
import Gallery from '../components/gallery';
import Team from '../components/team';


const Homepage = () => {
    return (
        <div>
            <Hero />
            <TrendingNews />
            <Categories />
            <SpecialEvents />
            <Insipirations />
            <Gallery />
            <Team />
        </div>
    )
}

export default Homepage;