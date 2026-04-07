import { useState } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";

const places = [
  { title: "Goa Beach", rating: "4.5", category: "Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
  { title: "Manali Hills", rating: "4.7", category: "Mountain", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
  { title: "Jaipur Palace", rating: "4.6", category: "Heritage", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41" },
  { title: "Kerala Backwaters", rating: "4.8", category: "Nature", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e" },
  { title: "Ladakh Mountains", rating: "4.9", category: "Mountain", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
  { title: "Agra Taj Mahal", rating: "4.8", category: "Heritage", image: "https://images.unsplash.com/photo-1585155770447-2f66e2a397b5" },
  { title: "Rishikesh Ganga", rating: "4.6", category: "Nature", image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429" },
  { title: "Andaman Islands", rating: "4.7", category: "Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
  { title: "Shimla Hills", rating: "4.5", category: "Mountain", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
  { title: "Udaipur Lake", rating: "4.7", category: "Nature", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c" },
];

export default function Home() {
  const [filter, setFilter] = useState("All");

  const filteredPlaces =
    filter === "All"
      ? places
      : places.filter((p) => p.category === filter);

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <div className="text-center py-12 bg-gradient-to-r from-blue-100 to-purple-100">
        <h1 className="text-4xl font-bold text-gray-800">
          Discover your next destination
        </h1>
      </div>

      {/* Filters */}
      <div className="flex gap-3 justify-center mt-6 flex-wrap">
        {["All", "Beach", "Mountain", "Heritage", "Nature"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full border ${
              filter === cat
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {filteredPlaces.map((place, index) => (
          <Card key={index} {...place} />
        ))}
      </div>
    </div>
  );
}