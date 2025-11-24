<<<<<<< HEAD
import Navbar from "../layout/Navbar";
=======
>>>>>>> 1bd8ebc7631f344a279bbc8a2187e37c6595eeea
import Button from "../ui/Button";
import ButtonTwo from "../ui/ButtonTwo";
import { Briefcase, CookingPot, Star, TrendingUp } from "lucide-react";

const Home = () => {
  const btnName = "Get AI Suggestion";
  const btnNameTwo = "Explore Recipes";
  //  <Button btnname={btnName} />
  //               <ButtonTwo btnname={btnNameTwo} />
  return (
    <div className="h-[80vh]  ">
      <div className="h-full flex flex-col gap-6 items-center justify-center max-w-6xl mx-auto px-4 relative">
<<<<<<< HEAD
        <div
          className="absolute w-30 h-30 top-14 left-0 rotate-20  bg-contain sm:bg-auto  sm:top-50 sm:-left-60 sm:h-full sm:w-full  bg-[url('https://png.pngtree.com/png-vector/20250728/ourmid/pngtree-testy-fast-food-burger-png-image_16906169.webp')] bg-no-repeat  blur-2xl
        "
        ></div>{" "}
        <div
          className="absolute w-30 h-30 top-14 left-0 rotate-20  bg-contain sm:bg-auto sm:top-50 sm:-left-60 sm:h-full sm:w-full bg-[url('https://png.pngtree.com/png-vector/20250728/ourmid/pngtree-testy-fast-food-burger-png-image_16906169.webp')] bg-no-repeat  
        "
        ></div>
        <div
          className="absolute  w-28 h-28 top-9 right-1 -rotate-10 bg-contain sm:top-20 sm:-right-60 sm:w-100 sm:h-100  bg-[url('https://static.vecteezy.com/system/resources/thumbnails/051/689/626/small/floated-broccoli-tomatoes-and-olives-with-rice-falling-into-a-plate-isolate-on-transparency-background-png.png')] 
           blur-2xl"
        ></div>
        <div className="absolute w-28 h-28 top-9 right-1 -rotate-10 bg-contain sm:top-20 sm:-right-60 sm:w-90 sm:h-100  bg-no-repeat bg-[url('https://static.vecteezy.com/system/resources/thumbnails/051/689/626/small/floated-broccoli-tomatoes-and-olives-with-rice-falling-into-a-plate-isolate-on-transparency-background-png.png')] "></div>
        {/* Badge */}
        <span className=" inline-flex animate-fade-in-down items-center px-4 py-2 sm:px-6 sm:py-2.5 rounded-full bg-orange-50 text-[#F83002] text-xs sm:text-lg font-semibold shadow-sm border border-orange-100 ">
          <CookingPot size={20} className="mr-2 size-4" />
=======
        <span className="absolute top-30 left-0 sm:top-20 sm:-left-25 h-30 w-30  sm:h-100 sm:w-100 bg-[url('https://png.pngtree.com/png-vector/20250728/ourmid/pngtree-testy-fast-food-burger-png-image_16906169.webp')] bg-no-repeat bg-cover"></span>

        {/* Badge */}
        <span className=" inline-flex animate-fade-in-down items-center px-6 py-2.5 rounded-full bg-orange-50 text-[#F83002] text-sm md:text-lg font-semibold shadow-sm border border-orange-100">
          <CookingPot size={20} className="mr-2" />
>>>>>>> 1bd8ebc7631f344a279bbc8a2187e37c6595eeea
          Smart Cooking Starts Here.
        </span>
        {/* Heading */}
        <h1 className="mt-4 text-3xl md:text-7xl font-bold tracking-tight animate-fade-in-up text-center">
          Quick Recipes &amp; <br />
          Better Ways{" "}
          <span className="text-[#6A38C2] relative">
            to Cook
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 358 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 5.8c54-4 98.5-4.3 137.3-3.5 39 .8 78.6 2.7 118.4 3.7 39.7 1 79.6 1.2 98.3 1.2"
                stroke="#6A38C2"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        {/* Subtitle */}
<<<<<<< HEAD
        <p className="sm:mt-4 font-normal text-sm sm:text-base text-neutral-600 max-w-lg text-center mx-auto ">
=======
        <p className="mt-4 font-normal text-sm sm:text-base text-neutral-600 max-w-lg text-center mx-auto">
>>>>>>> 1bd8ebc7631f344a279bbc8a2187e37c6595eeea
          AI Chef brings innovation to your kitchen, serving smart recipe ideas
          that balance flavor, freshness, and modern technology.
        </p>
        {/* Search Bar */}
        <div className="relative  animate-fade-in-up animation-delay-300 flex gap-4">
          <Button btnname={btnName} />
          <ButtonTwo btnname={btnNameTwo} />
        </div>
        {/* Stats */}
        <div className="flex items-center gap-8 mt-8 animate-fade-in-up animation-delay-450">
          <div className="sm:flex flex sm:flex-row flex-col  items-center sm:gap-2 justify-center text-center ">
            <TrendingUp className="text-[#6A38C2] size-5 " size={24} />
            <span className="text-sm sm:text-lg flex flex-col sm:flex-row">
              <strong className="font-bold">10k+</strong> Jobs Posted
            </span>
          </div>

          <div className="sm:flex flex  flex-col  items-center sm:gap-2 justify-center text-center sm:flex-row">
            <Star size={20} className="text-[#F83002]" />
            <span className="text-sm sm:text-lg flex flex-col sm:flex-row">
              <strong className="font-bold">8k+</strong> Companies
            </span>
          </div>

          <div className="sm:flex flex  flex-col  items-center sm:gap-2 justify-center text-center sm:flex-row ">
            <Briefcase size={20} className="text-[#6A38C2]" />
            <span className="text-sm sm:text-lg flex flex-col sm:flex-row">
              <strong className="font-bold">15k+</strong> Candidates
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
