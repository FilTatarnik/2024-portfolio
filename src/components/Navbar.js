import React, { useState } from "react";
import { Link } from "react-scroll";
import {
  Home,
  User,
  Briefcase,
  Mail,
  Menu,
  X,
  ChartColumnIncreasing,
  Cat,
  // Minus,
  // BriefcaseBusiness,
  // ArrowBigUp,
  CircleDollarSign,
  Leaf,
  Zap,
} from "lucide-react";
import { Palette } from "lucide-react";
import ThemeModal from "./ThemeModal";
import ContactFormModal from "./ContactFormModal"; // Import the new component
import OsrsStats from "./OsrsStats";
import PokemonCards from "./PokemonCards";
import TradingViewWidget from "./TradingViewWidget";
import StrainList from "./StrainList";
import WhosThatPokemon from "./WhosThatPokemon";

const Navbar = ({ isOpen, setIsOpen }) => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isOsrsModalOpen, setIsOsrsModalOpen] = useState(false);
  const [isPokemonModalOpen, setIsPokemonModalOpen] = useState(false);
  // const [isCodeSandboxModalOpen, setIsCodeSandboxModalOpen] = useState(false);
  const [isStocksModalOpen, setIsStocksModalOpen] = useState(false);
  const [isStrainModalOpen, setIsStrainModalOpen] = useState(false);
  const [isWhosThatPokemonModalOpen, setIsWhosThatPokemonModalOpen] =
    useState(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);

  const toggleThemeModal = () => {
    setIsThemeModalOpen(!isThemeModalOpen)
  };

  const toggleContactModal = () => {
    setIsContactModalOpen(!isContactModalOpen);
  };

  const toggleOsrsModal = () => {
    setIsOsrsModalOpen(!isOsrsModalOpen);
  };

  const togglePokemonModal = () => {
    setIsPokemonModalOpen(!isPokemonModalOpen);
  };

  // const toggleCodeSandbox = () => {
  //   setIsCodeSandboxModalOpen(!isCodeSandboxModalOpen);
  // };

  const toggleStocksModal = () => {
    setIsStocksModalOpen(!isStocksModalOpen);
  };

  const toggleStrainModal = () => {
    setIsStrainModalOpen(!isStrainModalOpen);
  };

  const toggleWhosThatPokemonModal = () => {
    setIsWhosThatPokemonModalOpen(!isWhosThatPokemonModalOpen);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 md:hidden"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      <nav
        className={`fixed left-0 top-0 h-full w-64 bg-white shadow-lg flex flex-col p-6 transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 z-40`}
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-universal-600">
            <Link
              to="home"
              smooth={true}
              duration={500}
              className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
            >
              Filip Tatarnik
            </Link>
          </h1>
          <p className="text-xs md:text-sm text-gray-600 mb-4 md:mb-12">
            Web Developer & Designer
          </p>
          <ul className="space-y-6">
            <li>
              <Link
                to="home"
                smooth={true}
                duration={500}
                className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
              >
                <Home size={20} className="mr-2" />
                Home
              </Link>
            </li>
            <li>
              <Link
                to="about"
                smooth={true}
                duration={500}
                className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
              >
                <User size={20} className="mr-2" />
                About
              </Link>
            </li>
            <li>
              <Link
                to="projects"
                smooth={true}
                duration={500}
                className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
              >
                <Briefcase size={20} className="mr-2" />
                Projects
              </Link>
            </li>
            <li>
              <button
                onClick={toggleContactModal}
                className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
              >
                <Mail size={20} className="mr-2" />
                Contact
              </button>
            </li>
            <li>
              <ul className="text-xs text-gray-400 uppercase tracking-widest">
                Fun Stuff
              </ul>
            </li>
            <li>
              <button
                onClick={toggleStocksModal}
                className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
              >
                <CircleDollarSign size={20} className="mr-2" />
                Stocks
              </button>
            </li>
            {/* <li>
              <button
                onClick={toggleOsrsModal}
                className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
              >
                <ChartColumnIncreasing size={20} className="mr-2" />
                Osrs Stats
              </button>
            </li>*/}
            <li>
              <button
                onClick={toggleStrainModal}
                className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
              >
                <Leaf size={20} className="mr-2" />
                Strain List
              </button>
            </li>
            <li>
              <button
                onClick={togglePokemonModal}
                className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
              >
                <Cat size={20} className="mr-2" />
                Pokemon Cards I Need
              </button>
            </li>
            <li>
              <button
                onClick={toggleWhosThatPokemonModal}
                className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
              >
                <Zap size={20} className="mr-2" />
                Who's That Pokemon
              </button>
            </li>
            <li>
              <button
                onClick={toggleThemeModal}
                className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
              >
                <Palette size={20} className="mr-2" />
                Theme
              </button>
            </li>
            {/* <li>
              <button onClick={togglePokemonModal} className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors">
                <Cat size={20} className="mr-2" />DragonBall Books I Need
              </button>
            </li> */}
            <li>
              {/* <img src="https://ghchart.rshah.org/FilTatarnik" alt="GitHub Contributions" class="contribution-chart" /> */}
            </li>
            <li>
              {/* <button onClick={toggleCodeSandbox} classname="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors">
                <Cat size={20} className='mr-2'/>Code Sandbox
              </button> */}
            </li>
          </ul>
        </div>
        <div className="text-sm text-gray-500">
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="flex items-center text-gray-700 hover:text-universal-600 cursor-pointer transition-colors"
          >
            FT
          </Link>
        </div>
      </nav>
      <ContactFormModal
        isOpen={isContactModalOpen}
        onClose={toggleContactModal}
      />
      <PokemonCards isOpen={isPokemonModalOpen} onClose={togglePokemonModal} />
      <OsrsStats isOpen={isOsrsModalOpen} onClose={toggleOsrsModal} />
      <TradingViewWidget
        isOpen={isStocksModalOpen}
        onClose={toggleStocksModal}
      />
      <StrainList isOpen={isStrainModalOpen} onClose={toggleStrainModal} />
      <WhosThatPokemon
        isOpen={isWhosThatPokemonModalOpen}
        onClose={toggleWhosThatPokemonModal}
      />
      <ThemeModal isOpen={isThemeModalOpen} onClose={toggleThemeModal} />
    </>
  );
};

export default Navbar;
