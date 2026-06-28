import shoppingImage from '../assets/shoppingImage.gif'
import smartphone from '/smartphone.png'
import { Link } from "react-router"

function LandingPage() {
    return (
        <div className="text-center">
        <div
            className='text-center' id="landingPageHeader">
                <img className="mb-4" src={smartphone} width={150} />
            <h1 className="display-4" id="headerText">Stay Connected!
                <br /> 
                Welcome to PhonesRUs!
            </h1>
            </div>
            <p className="lead mt-4 fs-4">Welcome to PhonesRUs your go to destination for the Hottest New Phones! <br /><strong>Happy Shopping!</strong></p>
            <img className="mt-2" id="shoppingImg" src={shoppingImage} width={600} />
            <br />
            <Link to="/newreleases" className="btn btn-danger btn lg mt-3 mb-5">New Releases</Link>
        </div>
    )
}

export default LandingPage;