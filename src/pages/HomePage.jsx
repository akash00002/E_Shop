import NavBar from '../components/NavBar'
import HeroCarousel from '../components/Crousel'
import Category from '../components/Category'
import NewArrivals from '../components/NewArrivals'
import Footer from '../components/Footer'

export default function HomePage() {
    return (
        <>
            <NavBar />
            <HeroCarousel />
            <Category />
            <NewArrivals />
            <Footer />
        </>
    )
}