import Form from "next/form";
import SearchFormReset from "./SearchFormReset";

export const Search = (query: { query?: string }) => {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <Form action={"/"} scroll={false} className="search-form">
        <input
          type="text"
          name="query"
          defaultValue={query ? query.query : "Test"}
          placeholder="Searching Starttups"
        />

        <div className="flex gap-2">
          {query && <SearchFormReset />}
          <button type="submit" className="search-btn">
            S
          </button>
        </div>
      </Form>
    </div>
  );
};

export default Search;
