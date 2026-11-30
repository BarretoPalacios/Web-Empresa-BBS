import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div className="w">
        <Link className="logo" to="/">
          WebNova<i />
        </Link>
        <span>Software a medida desde Perú · © {new Date().getFullYear()} WebNova SAC</span>
      </div>
    </footer>
  );
}
