import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "@/features/searchSlice";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const HeroSection = () => {
  const dispatch = useDispatch();
  const currentSearch = useSelector((state) => state.search.searchTerm);
  const [localSearch, setLocalSearch] = useState(currentSearch);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchTerm(localSearch));
  };

  return (
    <div className="bg-gradient-to-r from-blue-500 to bg-indigo-600 dark:from-gray-800 dark:to-gray-900 mt-8 py-12 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Find the Best Courses for You</h1>
        <p className="text-gray-200 dark:text-gray-400 mb-8">
          Discover, Learn, and Upskill with our wide range of courses
        </p>
        <form onSubmit={handleSearch} className="flex justify-center">
          <input
            type="text"
            placeholder="Search courses..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="flex-grow h-[30px] md:h-[40px] border-none bg-white w-[60%] px-6 py-2 rounded-l-full shadow-lg overflow-hidden"
          />
          <Button type="submit" className="text-white h-[30px] md:h-[40px] px-6 py-2 rounded-r-full">
            Search
          </Button>
        </form>
      </div>
    </div>
  );
};

export default HeroSection;
