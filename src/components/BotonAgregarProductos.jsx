import React from "react";
import { useState } from "react";
import AddProducts from "../pages/AddProducts";
import "../style/ButtonEvents.css";
import Modal from "./Modal/Modal";

const BotonAgregarProductos = ({ product,  setProducts, isEdit }) => {
  const [formularioVisible, setFormularioVisible] = useState(false);



  const HandleClick = () => {
    setFormularioVisible({
      formularioVisible: true
    });
  };
  const cerrarFormulario = () => {
    setFormularioVisible(false);
  };
  return (
    <>
      <button
        className="text-blue-700 hover:text-white border border-blue-500 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
        type="button"
        onClick={() => HandleClick()}
      >
        Agregar Producto
      </button>
      {formularioVisible && (
        <Modal closeModal={cerrarFormulario} products={product} setProducts={setProducts} isEdit={isEdit} />
      )}

    </>
  );
};
export default BotonAgregarProductos;
