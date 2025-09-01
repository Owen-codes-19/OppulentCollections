import './Head.css'

function Head(){
    return(
        <>
            <nav className="headNav">
                <img src="images/Logo.png" className="logo" alt="Logo" />
                <a href="#home" className="navOptions">Home</a>
                <a href="" className="navOptions">About Us</a>
                <a href="" className="navOptions">Contact Us</a>
                <a href="" className="navOptions"> <faShoppingCart /> Cart </a>
            </nav>
            <hr />
        </>
       
    );
}

export default Head;