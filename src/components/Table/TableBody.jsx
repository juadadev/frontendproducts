export const TableBody = ({ productsFiltered, selectItem, deleteProduct }) => {
  const FIELDS = ["name", "price", "quantity", "description"];

  return (
    <tbody>
      {productsFiltered.map((element) => (
        <tr
          className="bg-white border-b  border-gray-200 hover:bg-gray-50"
          key={element.id}
        >
          {FIELDS.map((campo) => (
            <td
              key={campo}
              className="px-5 py-5 border-b border-gray-200 bg-white text-sm"
            >
              <p className="text-gray-900 whitespace-no-wrap">
                {element[campo]}
              </p>
            </td>
          ))}
          <td className="px-6 py-4 flex space-x-3">
            <button
              className="text-blue-500 hover:text-blue-700"
              onClick={() => selectItem(element)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="icon icon-tabler icons-tabler-outline icon-tabler-edit"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1" />
                <path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z" />
                <path d="M16 5l3 3" />
              </svg>
            </button>
            <button
              className="text-red-500 hover:text-red-700"
              onClick={() => deleteProduct(element.id_product)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="icon icon-tabler icons-tabler-filled icon-tabler-trash"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M20 6a1 1 0 0 1 .117 1.993l-.117 .007h-.081l-.919 11a3 3 0 0 1 -2.824 2.995l-.176 .005h-8c-1.598 0 -2.904 -1.249 -2.992 -2.75l-.005 -.167l-.923 -11.083h-.08a1 1 0 0 1 -.117 -1.993l.117 -.007h16z" />
                <path d="M14 2a2 2 0 0 1 2 2a1 1 0 0 1 -1.993 .117l-.007 -.117h-4l-.007 .117a1 1 0 0 1 -1.993 -.117a2 2 0 0 1 1.85 -1.995l.15 -.005h4z" />
              </svg>
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  );
};
