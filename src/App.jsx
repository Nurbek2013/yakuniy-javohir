import { useState } from "react";
import "./App.css";

/* ====== DATA ====== */

const movies = [
  { id: 1, title: "Avengers Endgame", url: "http://uzmovi.club/tarjima-kino/38-qasoskorlar-final.html", desc: "Marvelning eng mashhur filmi." },
  { id: 2, title: "Spider-Man No Way Home", url: "https://uzmoviy.pro/321-spiderman-no-way-home", desc: "Eng ko‘p tomosha qilingan kino." }
];

const books = [
  { id: 1, title: "Alkimyogar", desc: "Populyar falsafiy roman." },
  { id: 2, title: "Ufq", desc: "O‘zbekiston adabiyotidagi mashhur asar." }
];

const tech = [
  { id: 1, title: "iPhone 15", desc: "Apple kompaniyasining yangi flagmani." },
  { id: 2, title: "Samsung S24", desc: "Samsungning kuchli smartfoni." }
];

/* ====== RATING ====== */
function Rating({ onRate }) {
  const [r, setR] = useState(0);
  return (
    <div className="stars">
      {[1,2,3,4,5].map(n => (
        <span key={n} className={r >= n ? "star active" : "star"} onClick={() => { setR(n); onRate(n); }}>★</span>
      ))}
    </div>
  );
}

/* ====== MAIN APP ====== */
export default function App() {
  const [page, setPage] = useState("home"); // home, movies, books, tech, item
  const [currentItem, setCurrentItem] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);

  const dataMap = { movies, books, tech };

  const openItem = (type, item) => {
    setCurrentItem({ type, ...item });
    setReviews([]);
    setRating(0);
    setPage("item");
  };

  const saveRating = () => {
    if (rating) setReviews([...reviews, rating]);
    setRating(0);
  };

  const renderHome = () => (
    <div className="page">
      <h1>Bosh Sahifa</h1>
      <p className="big-text">Kino, kitob va texnika haqida sharh berish, tomosha qilish va baholash.</p>
    </div>
  );

  const renderCategory = (type) => (
    <div className="page">
      <h1>{type === "movies" ? "Kinolar" : type === "books" ? "Kitoblar" : "Texnika"}</h1>
      <div className="product-grid">
        {dataMap[type].map(item => (
          <div key={item.id} className="product-card" onClick={() => openItem(type, item)}>
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderItem = () => (
    <div className="page">
      <h1>{currentItem.title}</h1>
      <p className="big-text">{currentItem.desc}</p>

      {currentItem.type === "movies" && (
        <iframe
          src={currentItem.url}
          width="100%"
          height="500"
          style={{ border: "none", borderRadius: "15px", marginBottom: "20px" }}
          allowFullScreen
        ></iframe>
      )}

      <h2>Baho bering</h2>
      <Rating onRate={(r) => setRating(r)} />
      <button className="btn" onClick={saveRating}>Saqlash</button>

      <h2>Sharhlar</h2>
      {reviews.length === 0 ? <p>Hali sharhlar yo‘q</p> :
        reviews.map((r,i)=><div className="review-item" key={i}>⭐ {r}</div>)
      }
    </div>
  );

  return (
    <div>
      <nav className="navbar">
        <div className="logo">Sharhlar Sayti</div>
        <div className="nav-links">
          <button onClick={()=>setPage("home")}>Bosh sahifa</button>
          <button onClick={()=>setPage("movies")}>Kinolar</button>
          <button onClick={()=>setPage("books")}>Kitoblar</button>
          <button onClick={()=>setPage("tech")}>Texnika</button>
        </div>
      </nav>

      {page === "home" && renderHome()}
      {page === "movies" && renderCategory("movies")}
      {page === "books" && renderCategory("books")}
      {page === "tech" && renderCategory("tech")}
      {page === "item" && renderItem()}
    </div>
  );
}
