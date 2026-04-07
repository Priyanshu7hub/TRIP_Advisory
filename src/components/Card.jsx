import { useNavigate } from "react-router-dom";

const Card = ({ title, rating, image }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    const id = title.toLowerCase().replaceAll(" ", "-");
    navigate(`/details/${id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-2xl shadow-md overflow-hidden 
      hover:scale-105 hover:shadow-xl transition duration-300 cursor-pointer"
    >
      <img
        src={image}
        alt={title}
        className="h-48 w-full object-cover"
        onError={(e) => {
          e.target.src = "https://placehold.co/400x300";
        }}
      />

      <div className="p-4">
        <h2 className="font-semibold text-lg text-gray-800">{title}</h2>
        <p className="text-yellow-500 mt-1">⭐ {rating}</p>
      </div>
    </div>
  );
};

export default Card;