import { Button, Modal, ModalHeader, ModalBody, ModalFooter, FormGroup } from 'reactstrap';
import { useState } from 'react';
import axios from 'axios';

const EditarProductos = ({ cerrarModalActualizar, selectProduct, products, setProducts }) => {
  const [productEdit, setProductEdit] = useState(selectProduct || {
    name: "",
    price: "",
    quantity: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setProductEdit({
      ...productEdit,
      [name]: type === "number" ? Number(value) : value,
    });
  };

  const editarProducto = async (id, productoEdit) => {
    
    
    
    try {
      
      const token = localStorage.getItem("jwt-token");
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      await axios.put(`${import.meta.env.VITE_BACKEND_URL}/products/${id}`, productoEdit, { headers });

     // 🔹 Actualizar el estado de productos después de editar
    const productosActualizados = products.map((product) =>
      product.id === id ? { ...product, ...productoEdit } : product
    );

    setProducts(productosActualizados);

      setProductEdit({
        nombre: "",
        precio: "",
        cantidad: "",
        descripcion: ""
      });


      cerrarModalActualizar();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Modal isOpen>
      <ModalHeader>
        <h3>Editar Registro</h3>
      </ModalHeader>

      <ModalBody>
        <FormGroup>
          <label>Nombre del Producto</label>
          <input className="form-control" type="text" name="name" value={productEdit.name} onChange={handleChange} />
        </FormGroup>

        <FormGroup>
          <label>Precio *</label>
          <input className="form-control" type="number" name="price" value={productEdit.price} onChange={handleChange} />
        </FormGroup>

        <FormGroup>
          <label>Cantidad</label>
          <input className="form-control" type="number" name="quantity" value={productEdit.quantity} onChange={handleChange} />
        </FormGroup>

        <FormGroup>
          <label>Descripción</label>
          <input className="form-control" type="text" name="description" value={productEdit.description} onChange={handleChange} />
        </FormGroup>
      </ModalBody>

      <ModalFooter>
        <Button color="primary" onClick={() => editarProducto(selectProduct.id, productEdit)}>Editar</Button>
        <Button color="danger" onClick={cerrarModalActualizar}>Cancelar</Button>
      </ModalFooter>
    </Modal>
    
  );
};


export default EditarProductos;