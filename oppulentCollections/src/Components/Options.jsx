import './Options.css'

function Options(){
    return(
        <>
        {/* These <a> should point to the same location as the ones in Head1.jsx */}
            <div className="optionsImages">
                <a href="" id="bath">
                    <img src="images/Bath.jpg" alt="Bathroom" />
                    <h4>BATHROOM</h4>
                    <button>SHOP NOW</button>
                </a>

                <a href="" id="bedroom">
                    <img src="images/Bedroom.jpg" alt="Bedroom" />
                    <h4>BEDROOM</h4>
                    <button>SHOP NOW</button>
                </a>

                <a href="" id="kitchen">
                    <img src="images/Kitchen.jpg" alt="kitchen" />
                    <h4>KITCHEN</h4>
                    <button>SHOP NOW</button>
                </a>

                <a href="" id="livingRoom">
                    <img src="images/LivingRoom.jpg" alt="living room" />
                    <h4>LIVING ROOM</h4>
                    <button>SHOP NOW</button>
                </a>

                <a href="" id="storage">
                    <img src="images/storage.jpg" alt="storage room" />
                    <h4>STORAGE</h4>
                    <button>SHOP NOW</button>
                </a>

                <a href="" id="entryway">
                    <img src="images/entryway.jpg" alt="entryway" />
                    <h4>ENTRYWAY</h4>
                    <button>SHOP NOW</button>
                </a>

                <a href="" id="outdoors">
                    <img src="images/outdoor.jpg" alt="outdoors" />
                    <h4>OUTDOORS</h4>
                    <button>SHOP NOW</button>
                </a>

                <a href="" id="deco">
                    <img src="images/deco.jpg" alt="Deco" />
                    <h4>DECO</h4>
                    <button>SHOP NOW</button>
                </a>

            </div>
        </>
    );
}

export default Options