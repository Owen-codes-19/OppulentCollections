import './LandingPage.css'

function LandingPage(){
    return(
            <>
            <div className="wholePage">
                 <div className="hero">
                    <h1>Shopping Brought to the Palm of Your Hand</h1>
                    <h2>Welcome to Opulent Collections. Discover Affordable Timeless Luxury Pieces, HandPicked for Your Space.</h2>
                    <button onClick={ ( ) => window.location.href="/Home"}>
                        Shop Now
                    </button>
                </div>
                <div className="hook">
                    <h2>Why Us?</h2>
                    <ul className="list1">
                        <li>Curated Luxury at Affordable Prices</li>
                        <li>Fast Delivery</li>
                        <li>Secure Checkout</li>
                    </ul>

                    <h2>Featured Collections</h2>
                    <ul className="list2">
                        <li>Home Deco</li>
                        <li>Outdoors</li>
                        <li>Entryway</li>
                        <p>And so Much More...</p>
                        <button onClick={() => window.location.href="/Home" }>
                            Check Them Out
                        </button>
                    </ul>
                </div>
                <h2 className="testH2">Customer Reviews </h2>
                <div className="testimonials">
                    
                    <p className="testimonial1">
                        "Changed my living room completely."
                    </p>

                    <p className="testimonial2">
                        "Good products and good prices! Highly recommend"
                    </p>

                    <p className="testimonial3">
                        "Excellent customer service. I was really satisfied"
                    </p>
                </div>
                <div className="FAQs">
                    <h2>FAQs</h2>
                    <details>
                        <summary>"How long does shipping take?"</summary>
                        <p>This depends on the customers location but orders within Nairobi are delivered in the same day</p>
                    </details>
                    <br/>
                    <details>
                        <summary>"Do you accept returns?"</summary>
                        <p>It heavily depends on the condition of the product being returned.</p>
                    </details>
                    <br/>
                    <details>
                        <summary>"Is my payment info safe?"</summary>
                        <p>Absolutely. Opulent Collections does not have any access to your personal info</p>
                    </details>
                </div>

                <div className="finalCTA">
                    <h3>Bring Elegance Home Today</h3>
                    <button onClick={ () => window.location.href="/Home"}>
                        Start Shopping
                    </button>
                </div>
            </div>

        </>
    );
}

export default LandingPage