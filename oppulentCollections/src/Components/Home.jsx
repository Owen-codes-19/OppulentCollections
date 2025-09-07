import Head from "./Head";
import Head1 from "./Head1";
import Hero from "./Hero";
import Options from "./Options";
import Footer from "./footer"

function Home(){
    console.log("Home is rendering")
    return(
        <>
            <Head />
            <Head1 />
            <Hero />
            <Options />
            <Footer />
        </>
    );    
}

export default Home