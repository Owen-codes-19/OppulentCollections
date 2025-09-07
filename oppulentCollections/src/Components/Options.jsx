import './Options.css';
import { Link } from 'react-router-dom';
import {
  FaBath, FaBed, FaUtensils, FaCouch, FaBoxes,
  FaDoorOpen, FaTree, FaPaintBrush, FaSuitcase
} from 'react-icons/fa';

const categories = [
  { id: 'bath', label: 'BATHROOM', img: 'images/Bath.jpg', icon: <FaBath /> },
  { id: 'bedroom', label: 'BEDROOM', img: 'images/Bedroom.jpg', icon: <FaBed /> },
  { id: 'kitchen', label: 'KITCHEN', img: 'images/Kitchen.jpg', icon: <FaUtensils /> },
  { id: 'furniture', label: 'FURNITURE', img: 'images/LivingRoom.jpg', icon: <FaCouch /> },
  { id: 'storage', label: 'STORAGE', img: 'images/storage.jpg', icon: <FaBoxes /> },
  { id: 'entryway', label: 'ENTRYWAY', img: 'images/entryway.jpg', icon: <FaDoorOpen /> },
  { id: 'outdoors', label: 'OUTDOORS', img: 'images/outdoor.jpg', icon: <FaTree /> },
  { id: 'deco', label: 'HOME DECOR', img: 'images/deco.jpg', icon: <FaPaintBrush /> },
  { id: 'travel', label: 'TRAVEL & SELF CARE', img: 'images/travel.jpg', icon: <FaSuitcase /> },
];

function Options() {
  return (
    <section className="optionsSection">
      <h2 className="optionsTitle">Explore Our Categories</h2>
      <div className="optionsImages">
        {categories.map(({ id, label, img, icon }) => (
          <Link to={`/${id}`} key={id} className="categoryCard" aria-label={`Shop ${label}`}>
            <div className="imageWrapper">
              <img src={img} alt={label} />
            </div>
            <h4>{icon} {label}</h4>
            <button>SHOP NOW</button>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Options;
