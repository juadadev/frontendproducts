export const Search = ({ filterName, setFilterName }) => {
  return (
    <div className="flex items-center w-80 border border-gray-300 rounded-lg bg-gray-50 px-3">
      <svg
        className="w-4 h-4 text-gray-500"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 20 20"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
        />
      </svg>
      <input
        type="text"
        className="flex-1 py-2 ps-3 text-sm text-gray-900 bg-gray-50 focus:outline-none"
        placeholder="Buscar producto"
        value={filterName}
        onChange={(e) => setFilterName(e.target.value)}
      />
    </div>
  );
};
