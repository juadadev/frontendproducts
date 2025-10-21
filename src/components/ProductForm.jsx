import { useState } from "react";
import axios from "axios";

const ProductForm = ({
  closeModal,
  selectProduct,
  setProducts,
  isEdit,
  products,
}) => {
  // Estado del formulario
  const [formData, setFormData] = useState(
    selectProduct || {
      name: "",
      price: "",
      quantity: "",
      description: "",
    },
  );

  // Manejo de cambios en los inputs
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "number" ? Number(value) : value,
    });
  };

  // Validar campos antes de agregar
  const validateForm = () => {
    if (!isEdit) {
      // Solo validar si es agregar
      if (!formData.name || !formData.price || !formData.quantity) {
        alert("Todos los campos son obligatorios excepto la descripción.");
        return false;
      }
    }
    return true;
  };

  // Función para agregar o editar producto
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const token = localStorage.getItem("jwt-token");
      const headers = { Authorization: `Bearer ${token}` };

      if (isEdit) {
        // Modo Edición
        await axios.put(
          `${import.meta.env.VITE_BACKEND_URL}/products/${selectProduct.id_product}`,
          formData,
          { headers },
        );

        const productosActualizados = products.map((p) =>
          p.id_product === selectProduct.id_product ? { ...p, ...formData } : p,
        );
        setProducts(productosActualizados);
      } else {
        // Modo Agregar
        const response = await axios.post(
          `${import.meta.env.VITE_BACKEND_URL}/products`,
          formData,
          { headers },
        );

        setProducts([...products, response.data]);
        setFormData({
          nombre: "",
          precio: "",
          cantidad: "",
          descripcion: "",
        });
        // toast.success("Producto registrado existosamente")
        console.log("Producto registrado existosamente");
      }

      closeModal();
    } catch (error) {
      console.error("Error al procesar el producto:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      <div className="grid gap-4 mb-4 grid-cols-2">
        <div className="col-span-2">
          <label
            htmlFor="name"
            className="block mb-2 text-sm font-medium text-gray-900"
          >
            Nombre
          </label>
          <input
            type="text"
            name="name"
            id="name"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            placeholder="Coca-Cola"
            value={formData.name}
            onChange={handleChange}
            required={!isEdit}
          />
        </div>

        <div className="col-span-2 sm:col-span-1">
          <label
            htmlFor="price"
            className="block mb-2 text-sm font-medium text-gray-900"
          >
            Precio
          </label>
          <input
            type="number"
            name="price"
            id="price"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            placeholder="2999"
            value={formData.price}
            onChange={handleChange}
            required={!isEdit}
          />
        </div>

        <div className="col-span-2 sm:col-span-1">
          <label
            htmlFor="quantity"
            className="block mb-2 text-sm font-medium text-gray-900"
          >
            Cantidad
          </label>
          <input
            type="number"
            name="quantity"
            id="quantity"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            placeholder="2"
            value={formData.quantity}
            onChange={handleChange}
            required={!isEdit}
          />
        </div>

        <div className="col-span-2">
          <label
            htmlFor="description"
            className="block mb-2 text-sm font-medium text-gray-900"
          >
            Descripción
          </label>
          <textarea
            id="description"
            name="description"
            rows="4"
            className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300"
            placeholder="Ej: Gaseosa"
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>
      </div>

      <button
        type="submit"
        className="text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5"
      >
        {isEdit ? "Guardar Cambios" : "Agregar"}
      </button>
    </form>
  );
};

export default ProductForm;
