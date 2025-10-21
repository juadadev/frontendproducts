import { useState, useEffect } from "react";
import axios from "axios";

import Modal from "../components/Modal/Modal";
import { Header_2 } from "./Header_";
import { Table } from "../components/Table";
import { Card } from "../components/Card";

const ProductosPage = () => {
  const [productos, setProductos] = useState([]);
  const [selectProduct, setSelectProduct] = useState(null);
  const [editarForm, setEditarForm] = useState(false);
  const [filtroNombre, setFiltroNombre] = useState("");

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const token = localStorage.getItem("jwt-token");
      const headers = { Authorization: `Bearer ${token}` };
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/products`,
        { headers },
      );
      setProductos(response.data);
    } catch (error) {
      console.error("Error cargando productos:", error);
    }
  };

  const cerrarModalActualizar = () => setEditarForm(false);

  const seleccionarElemento = (elemento) => {
    setSelectProduct({
      id_product: elemento.id_product,
      name: elemento.name,
      price: elemento.price,
      quantity: elemento.quantity,
      description: elemento.description,
    });
    setEditarForm(true);
  };

  const eliminarProducto = async (id) => {
    try {
      const token = localStorage.getItem("jwt-token");
      const headers = { Authorization: `Bearer ${token}` };
      await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/products/${id}`, {
        headers,
      });

      const nuevosProductos = productos.filter(
        (producto) => producto.id_product !== id,
      );
      setProductos(nuevosProductos);
    } catch (error) {
      console.error("Error eliminando producto:", error);
    }
  };

  const totalProductos = productos.reduce((total, p) => total + p.quantity, 0);
  const costoTotal = productos.reduce(
    (total, p) => total + p.price * p.quantity,
    0,
  );

  const productosFiltrados = productos.filter((p) =>
    p.name.toLowerCase().includes(filtroNombre.toLowerCase()),
  );

  return (
    <div className="p-4">
      <Header_2
        products={productos}
        setProducts={setProductos}
        editForm={editarForm}
      />

      <div className="flex flex-row pt-20 space-x-4">
        <Card
          name="Total de Productos"
          total={totalProductos}
          image="fa-solid fa-boxes-stacked"
        />
        <Card
          name="Costo total de Productos"
          total={costoTotal}
          image="fa-sharp fa-solid fa-sack-dollar"
          symbol="$"
        />
      </div>

      <Table
        productsFiltered={productosFiltrados}
        filterName={filtroNombre}
        setFilterName={setFiltroNombre}
        selectItem={seleccionarElemento}
        deleteProduct={eliminarProducto}
      />

      {editarForm && selectProduct && (
        <Modal
          closeModal={cerrarModalActualizar}
          selectProduct={selectProduct}
          setProducts={setProductos}
          products={productos}
          isEdit={editarForm}
        />
      )}
    </div>
  );
};

export default ProductosPage;
