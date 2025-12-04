import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#222",
        color: "white",
      }}
    >
      <h2>Mi Tienda</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <span>Inicio</span>
        <span>Productos</span>
        <span>Contacto</span>
      </div>

      <CartWidget />
    </nav>
  );
};

export default NavBar;
