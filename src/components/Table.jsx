import { Search } from "./Search";
import { TableHead } from "./Table/TableHead";
import { TableBody } from "./Table/TableBody";

export const Table = ({
  productsFiltered,
  filterName,
  setFilterName,
  selectItem,
  deleteProduct,
}) => {
  return (
    <div className="inline-block min-w-full shadow rounded-lg overflow-hidden pt-6">
      <Search filterName={filterName} setFilterName={setFilterName} />

      <table className="min-w-full leading-none text-gray-500">
        <TableHead />
        <TableBody
          productsFiltered={productsFiltered}
          selectItem={selectItem}
          deleteProduct={deleteProduct}
        />
      </table>
    </div>
  );
};
