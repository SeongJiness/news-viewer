import React from "react";
import NewsItem from "./NewsItem";
import axios from "axios";
import usePromise from "../lib/usePromise";

const NewsList = ({ category }) => {
  const [loading, response, error] = usePromise(() => {
    const query = category === "all" ? "" : `&category=${category}`;
    return axios.get(
      `https://newsapi.org/v2/top-headlines?country=us${query}&apiKey=8d367b34a63e4683adb048039da759d3`
    );
  }, [category]);

  // 공통 컨테이너 클래스 (NewsListBlock 대체)
  const containerClass =
    "box-border pb-12 w-full max-w-[768px] mx-auto mt-8 px-4 md:px-0";

  // 대기중일 때
  if (loading) {
    return (
      <div className={`${containerClass} text-center text-xl`}>대기중...</div>
    );
  }

  // 아직 response 값이 설정되지 않았을 때
  if (!response) {
    return null;
  }

  // 에러가 발생했을 때
  if (error) {
    return (
      <div
        className={`${containerClass} text-center text-red-500 text-xl font-bold`}
      >
        에러 발생!
      </div>
    );
  }

  // response 값이 유효할 때
  const { articles } = response.data;
  return (
    <div className={containerClass}>
      {articles.map((article) => (
        <NewsItem key={article.url} article={article} />
      ))}
    </div>
  );
};

export default NewsList;
