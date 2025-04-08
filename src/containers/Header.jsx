
import { useState, useEffect } from "react";
// import { Table, Button} from "reactstrap";

import axios from "axios";

import Modal from "../components/Modal/Modal";
import { Header_2 } from "./Header_";
import { Table } from "../components/Table";
import { Card } from "../components/Card";


const Header = () => {

  //Crear State de productos
  const [productos, setProductos] = useState([]);

  const [selectProduct, setSelectProduct] = useState([])
  const [editarForm, setEditarForm] = useState(false);


  const [filtroNombre, setFiltroNombre] = useState(""); // Nuevo estado para el filtro de búsqueda

  useEffect(() => {
    cargarProductos();
  }, [])

  const cargarProductos = async () => {
    try {
      const token = localStorage.getItem("jwt-token");
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/products`, { headers });

      setProductos(response.data);
      console.log(response.data);



    } catch (error) {
      console.log(error);

    }
  }


  const cerrarModalActualizar = () => {
    setEditarForm(false);
  }

  const seleccionarElemento = (elemento) => {
    setSelectProduct({
      id: elemento.id,
      name: elemento.name,
      price: elemento.price,
      quantity: elemento.quantity,
      description: elemento.description,
    });
    console.log("FormularioDatos --> " + selectProduct.name);
    console.log("id --> " + elemento.id);


    setEditarForm(true)

  };

  const eliminarProducto = async (id) => {
    try {
      const token = localStorage.getItem("jwt-token");

      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/products/${id}`, { headers });

      const nuevosProductos = productos.filter((producto) => producto.id !== id);

      setProductos(nuevosProductos);


    } catch (error) {

    }

  };



  const titulo = productos.length === 0 ? 'No hay Productos' : '';

  const totalProductos = productos.reduce((total ,producto) => {
    return total + producto.quantity;
  }, 0);



  const costoTotal = productos.reduce((total, producto) => {
    return total + producto.price * producto.quantity;
  }, 0);
  const filtrarProductosPorNombre = (productos, filtroNombre) => {
    return productos.filter((producto) =>
      producto.name.toLowerCase().includes(filtroNombre.toLowerCase())
    );
  };

  const productosFiltrados = filtrarProductosPorNombre(productos, filtroNombre);
  return (
    <div className="p-4">

      <Header_2 products={productos} setProducts={setProductos} editForm={editarForm} />
      <div className="flex flex-row pt-20 space-x-4">
        <Card name={"Total de Productos"} total={totalProductos} image="fa-solid fa-boxes-stacked" />

        <Card name={"Costo total de Productos"} total={costoTotal} image="fa-sharp fa-solid fa-sack-dollar" symbol="$"  />
      </div>



      <Table productsFiltered={productosFiltrados} filterName={filtroNombre} setFilterName={setFiltroNombre} selectItem={seleccionarElemento} deleteProduct={eliminarProducto} />

      {editarForm && <Modal closeModal={cerrarModalActualizar} selectProduct={selectProduct} setProducts={setProductos} products={productos} isEdit={editarForm} />}



    </div>

  );
}

export default Header;