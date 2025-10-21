import { FaRegEye, FaStar, FaShareAlt, FaRegBookmark } from "react-icons/fa";
import { format } from "date-fns";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    tags,
  } = news;

  return (
    <div className="card bg-base-100 shadow-md  rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex  bg-base-200 justify-between items-center px-4 pt-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-gray-800">{author.name}</h3>
            <p className="text-sm text-gray-500">
              {format(new Date(author.published_date), "yyyy-MM-dd")}
            </p>
          </div>
        </div>
        <button className="btn btn-ghost btn-sm text-gray-600 flex gap-1">
            <FaRegBookmark></FaRegBookmark>
          <FaShareAlt size={18} />
        </button>
      </div>

      {/* Title */}
      <h2 className="px-4 mt-3 font-bold text-lg text-gray-900 leading-snug">
        {title}
      </h2>

      {/* Image */}
      <figure className="px-4 pt-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="w-full h-60 object-cover rounded-xl"
        />
      </figure>

      {/* Description */}
      <div className="px-4 py-3 text-gray-700 text-sm leading-relaxed">
        {details.slice(0, 200)}...
        <span className="text-orange-500 font-medium cursor-pointer ml-1">
          Read More
        </span>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 flex justify-between items-center px-4 py-3">
        <div className="flex items-center gap-2 text-orange-500">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={`${
                i < rating.number ? "text-orange-500" : "text-gray-300"
              }`}
            />
          ))}
          <span className="ml-2 text-gray-700 font-medium">
            {rating.number.toFixed(1)}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-500">
          <FaRegEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
