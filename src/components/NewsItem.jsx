const NewsItem = ({ article }) => {
  const { title, description, url, urlToImage } = article;

  return (
    /* NewsItemBlock -> flex와 margin-top(상단 요소가 있을 때만) 적용 */
    <div className="flex border-2 my-4 p-4">
      {urlToImage && (
        /* .thumbnail */
        <div className="mr-4 shrink-0">
          <a href={url} target="_blank" rel="noopener noreferrer">
            {/* img 태그 스타일: object-cover는 object-fit: cover와 동일 */}
            <img
              src={urlToImage}
              alt="thumbnail"
              className="block w-40 h-[100px] object-cover"
            />
          </a>
        </div>
      )}
      {/* .contents */}
      <div className="leading-normal">
        <h2 className="m-0 text-xl font-bold">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black"
          >
            {title}
          </a>
        </h2>
        <p className="m-0 mt-2 leading-[1.5] whitespace-normal">
          {description}
        </p>
      </div>
    </div>
  );
};

export default NewsItem;
