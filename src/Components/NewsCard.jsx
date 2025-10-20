import React from "react";
import { FaEye, FaRegBookmark, FaShareAlt } from "react-icons/fa";
import { AiFillStar } from "react-icons/ai";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    tags,
  } = news;

  // Convert published date to readable format
  const date = new Date(author.published_date).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="bg-base-100 shadow-md rounded-xl border border-gray-200 overflow-hidden mb-6 hover:shadow-lg transition-all duration-300">
      {/* Author section */}
      <div className="flex justify-between items-center p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover border"
          />
          <div>
            <h3 className="font-semibold text-gray-800">{author.name}</h3>
            <p className="text-sm text-gray-500">{date}</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button className="text-gray-500 hover:text-blue-600">
            <FaRegBookmark size={18} />
          </button>
          <button className="text-gray-500 hover:text-blue-600">
            <FaShareAlt size={18} />
          </button>
        </div>
      </div>

      {/* News Title */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-800 leading-snug mb-3">
          {title}
        </h2>

        {/* Thumbnail */}
        <div className="rounded-lg overflow-hidden mb-3">
          <img
            src={thumbnail_url}
            alt={title}
            className="w-full h-70 object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-2">
          {details.length > 200 ? details.slice(0, 200) + "..." : details}
        </p>
        <Link
          to={`/news-Details/${id}`}
          className="text-orange-500 font-semibold hover:underline"
        >
          Read More
        </Link>

        {/* Tags */}
        <div className="mt-3 text-xs text-gray-500">
          <strong>Tags:</strong> {tags.join(", ")}
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 py-3 border-t border-gray-200 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <AiFillStar className="text-orange-400" />
          <span className="font-semibold">{rating.number}</span>
        </div>

        <div className="flex items-center gap-1">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
