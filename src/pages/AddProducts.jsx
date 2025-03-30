import React, { useState } from "react";
import "../style/AddProducts.css";

import { v4 as uuidv4 } from 'uuid';
import axios from "axios";


const AddProducts = ({ crearProductos }) => {
  const [products, setProducts] = useState({
    name: "",
    price: "",
    quantity: "",
    description: ""
  });

  const [error, setError] = useState(false);

  const actualizarEstado = (e) => {
    const { name, value, type } = e.target;

  setProducts({
    ...products,
    [name]: type === "number" ? Number(value) : value,
  });
  };


 
  const { name, price, quantity, description } = products;

  const submitProducto = async (e) => {
    const t = localStorage.getItem("jwt-token");
    e.preventDefault();

    if (
      !name ||
      price == 0 ||
      quantity == 0
    ) {
      // toast.success("Error: los campos no pueden estar vacios")
      console.log("Error: los campos no pueden estar vacios");
      
      setError(true);
      return;
    }

    setError(false);


    // Enviar el producto al backend
    const response = await axios
      .post(`${import.meta.env.VITE_BACKEND_URL}/products`, products, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${t}`,
        }
      })
      .then((response) => {
        console.log(response.data); // Maneja la respuesta del backend
        crearProductos(products);
        setProducts({
          nombre: "",
          precio: "",
          cantidad: "",
          descripcion: ""
        });
        // toast.success("Producto registrado existosamente")
        console.log("Producto registrado existosamente");
        
      })
      
      .catch((error) => {
        console.error(error); 
        console.log(error.response);
        
        // toast.error("ERROR: "+ error.response.data.data.error)
        // Maneja los errores en caso de que ocurran
      });
  };

  return (
    <form onSubmit={submitProducto}>
      {/* <Toaster />  */}
           <div>
        <label>Nombre del Producto</label>
        <input
          type="text"
          name="name"
          placeholder="Coca-Cola"
          className="input input-name"
          value={name}
          onChange={actualizarEstado}
          required
        />

        <br />

        <label>Precio *</label>
        <input
          type="number"
          name="price"
          placeholder="$ 0"
          value={price}
          onChange={actualizarEstado}
         
        />
        <br />

        <label htmlFor="cantidad">Cantidad</label>
        <input
          type="number"
          name="quantity"
          placeholder="0"
          value={quantity}
          onChange={actualizarEstado}
          required
        />
        <br />

        <label>Descripción</label>
        <input
          type="text"
          name="description"
          value={description}
          onChange={actualizarEstado}
        />

        <br />
      </div>

      <button type="submit" className="btn btn-outline-success">
        CREAR
      </button>
    </form>
  );
};

export default AddProducts;