import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

const data = {
  "goa-beach": {
    title: "Goa Beach",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    desc: "Beautiful beach with amazing sunset views and relaxing vibes.",
  },
  "manali-hills": {
    title: "Manali Hills",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    desc: "Snow-covered mountains and peaceful scenic beauty.",
  },
  "jaipur-palace": {
    title: "Jaipur Palace",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
    desc: "Historic palace with royal architecture and culture.",
  },
};

export default function Details() {
  const { id } = useParams();
  const place = data[id];

  if (!place) return <h1 className="p-6">Place not found</h1>;

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <img
          src={place.image}
          className="w-full h-72 object-cover rounded-xl"
        />

        <h1 className="text-3xl font-bold mt-4">{place.title}</h1>
        <p className="text-yellow-500 mt-1">⭐ {place.rating}</p>
        <p className="mt-4 text-gray-600">{place.desc}</p>
      </div>
    </div>
  );
}