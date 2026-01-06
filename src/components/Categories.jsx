import { NavLink } from "react-router-dom";

const categories = [
  { name: "all", text: "전체보기" },
  { name: "business", text: "비즈니스" },
  { name: "entertainment", text: "엔터테인먼트" },
  { name: "health", text: "건강" },
  { name: "science", text: "과학" },
  { name: "sports", text: "스포츠" },
  { name: "technology", text: "기술" },
];

const Categories = () => {
  return (
    /* CategoriesBlock: 중앙 정렬 및 모바일 가로 스크롤 */
    <div className="flex p-4 w-full max-w-[768px] mx-auto overflow-x-auto">
      {categories.map((c) => (
        <NavLink
          key={c.name}
          to={c.name === "all" ? "/" : `/${c.name}`}
          /* isActive 인자를 활용해 동적 스타일링 */
          className={({ isActive }) =>
            `text-[1.125rem] cursor-pointer whitespace-pre no-underline pb-1 ml-4 first:ml-0 transition-colors ${
              isActive
                ? "font-semibold border-b-2 border-[#22b8cf] text-[#22b8cf] hover:text-[#3bc9db]"
                : "text-inherit hover:text-[#495057]"
            }`
          }
        >
          {c.text}
        </NavLink>
      ))}
    </div>
  );
};

export default Categories;
