import BotonAgregarProductos from "../components/BotonAgregarProductos";
import { BotonBackup } from "../components/BotonBackup";
import axios from "axios";

export const Header_2 = ({ products, setProducts, editForm }) => {
  const makeBackup = async () => {
    try {
      const token = localStorage.getItem("jwt-token");
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      // Call the backup endpoint
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/backup/backup`,
        { headers },
      );
      alert(response.data.mensaje); // Show success message
    } catch (error) {
      console.error("Error realizando el backup:", error);
      if (error.response) {
        alert(`Error: ${error.response.data.detail}`);
      } else {
        alert("Error desconocido al realizar el backup.");
      }
    }
  };

  return (
    <nav
      className={`bg-white w-full z-20 top-0 start-0 border-b border-gray-200 ${editForm ? "" : "fixed"}`}
    >
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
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
            className="icon icon-tabler icons-tabler-outline icon-tabler-building-store"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M3 21l18 0" />
            <path d="M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4" />
            <path d="M5 21l0 -10.15" />
            <path d="M19 21l0 -10.15" />
            <path d="M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4" />
          </svg>
          <span className="self-center text-2xl font-semibold whitespace-nowrap">
            Inventario
          </span>
        </a>
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <BotonAgregarProductos
            product={products}
            setProducts={setProducts}
            isEdit={editForm}
          />

          <BotonBackup makeBackup={makeBackup} />
        </div>
      </div>
    </nav>
  );
};
