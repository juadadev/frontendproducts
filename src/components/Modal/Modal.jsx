import ModalHeader from "./ModalHeader";
import ProductForm from "../ProductForm";

const Modal = ({
  closeModal,
  selectProduct,
  setProducts,
  isEdit,
  products,
}) => {
  return (
    <dialog open className="fondo-difuminado">
      <div className="relative p-4 w-full max-w-md max-h-full">
        <div className="relative bg-white rounded-lg shadow-sm">
          <ModalHeader closeModal={closeModal} isEdit={isEdit} />

          <ProductForm
            closeModal={closeModal}
            selectProduct={selectProduct}
            setProducts={setProducts}
            isEdit={isEdit}
            products={products}
          />
        </div>
      </div>
    </dialog>
  );
};

export default Modal;
