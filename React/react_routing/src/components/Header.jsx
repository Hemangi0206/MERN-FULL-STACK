import { Link } from "react-router-dom";
const Header = () => {
  return (
    <>
      <div className="w-full bg-yellow-950 px-8 py-4 flex justify-between items-center shadow-md border-b border-b-orange-300">
        <div className="flex flex-col">
          <Link
            to={"/"}
            className="text-3xl text-[#F8F3EB] font-bold tracking-widest"
          >
            ÉLORIA
          </Link>
          <span className="text-xs text-[#C6A477] tracking-[4px]">
            THE ART OF BEAUTY
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to={"/register"}
            className="px-6 py-2.5 rounded-md border border-[#C6A477] text-[#F8F3EB] hover:bg-[#C6A477] hover:text-[#321B14] transition duration-300"
          >
            Register
          </Link>
          <Link
            to={"/login"}
            className="px-7 py-2.5 rounded-md bg-[#C6A477] text-[#321B14] font-semibold hover:bg-[#D8B98E] transition duration-300 shadow-sm"
          >
            Login
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;
