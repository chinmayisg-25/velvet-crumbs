import "../styles/Logo.css";
function Logo({ light = false }) {
  return (
    <a
      href="#home"
      className={`logo ${light ? "logo-light" : ""}`}
    >
      Velvet <span>Crumbs</span>
    </a>
  );
}

export default Logo;