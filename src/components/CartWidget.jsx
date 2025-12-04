import { useState } from "react";

const CartWidget = () => {
    const [cantidad, setCantidad] = useState(0);

    const sumar = () => {
        setCantidad(cantidad + 1);
    };

    return (
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <button onClick={sumar}>🛒</button>
        <span>{cantidad}</span>
        </div>
    );
};

export default CartWidget;
