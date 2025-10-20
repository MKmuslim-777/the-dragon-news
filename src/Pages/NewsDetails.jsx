import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import RightAside from "../Components/HomeLayout/RightAside";
import NewsDetailsCard from "../Components/HomeLayout/NewsDetailsCard";
import { useLoaderData, useParams } from "react-router";

const NewsDetails = () => {
  const data = useLoaderData();
  // console.log(data);
  const { id } = useParams();
  const [news, setNews] = useState({});
  // console.log(id, data);

  useEffect(() => {
    const newsDetails = data.find((singleNews) => singleNews.id == id);
    setNews(newsDetails);
  }, [data, id]);
  // console.log(news);
  // const { title, description } = news;
  return (
    <div>
      <header className="mt-5">
        <Header></Header>
      </header>
      <main className="w-11/12 mx-auto py-5 grid grid-cols-12">
        <section className="col-span-9">
          <h2 className="font-bold text-3xl">Dragon News</h2>
          <NewsDetailsCard key={news.id} news={news}></NewsDetailsCard>
        </section>
        <aside className="col-span-3">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default NewsDetails;
