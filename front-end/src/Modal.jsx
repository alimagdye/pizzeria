import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const Modal = ({ children }) => {
    const elementReference = useRef(null);
    if (!elementReference.current) {
        elementReference.current = document.createElement("div");
    }

    useEffect(() => {
        const modalRoot = document.getElementById("modal");
        modalRoot.appendChild(elementReference.current);
        return () => modalRoot.removeChild(elementReference.current);
    }, []);

    return createPortal(<div>{children}</div>, elementReference.current);
};

export default Modal;
