export const Card = ({ name, total, image, symbol }) => {
  return (
    <div className="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm p-4 flex items-center gap-4">
      <div className="flex-shrink-0">
        <i className={`${image} text-5xl text-blue-500`}></i>
      </div>

      <div className="flex-1">
        <h5 className="text-xl font-semibold tracking-tight text-gray-900">
          {name}
        </h5>
        <div className="mt-2">
          <span className="text-2xl font-bold text-gray-900">
            {symbol} {total}
          </span>
        </div>
      </div>
    </div>
  );
};
