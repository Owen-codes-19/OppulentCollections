import './LandingPage.css'

function LandingPage(){
    return(
        <>
            <div className="hero">
                <h1>Shopping Brought to the Palm of Your Hand</h1>
                <p>Welcome to Opulent Collections. Discover timeless luxury. Shop now.</p>
                <button onClick={ ( ) => window.location.href="/Home"}>
                    Enter Store
                </button>
            </div>

        </>
    );
}

export default LandingPage