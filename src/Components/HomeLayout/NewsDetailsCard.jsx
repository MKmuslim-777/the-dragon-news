import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router";

const NewsDetailsCard = ({ news }) => {
  return (
    <div className="p-5">
      <div className="space-y-8 mt-5 p-5 border border-gray-300 rounded-xl">
        <img
          className="w-full h-[450px] object-cover rounded-xl"
          src={news.image_url}
          alt=""
        />
        <h2 className="text-2xl font-semibold">{news.title}</h2>
        <p className="pr-5">{news.details}</p>
        <Link
          className="btn btn-secondary text-white"
          to={`/category/${news.category_id}`}
        >
          <FaArrowLeft />
          All news in this category
        </Link>
      </div>
    </div>
  );
};

export default NewsDetailsCard;
