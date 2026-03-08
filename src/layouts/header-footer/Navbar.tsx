import React, { useRef } from "react";

function Navbar({
  tuKhoaTimKiem,
  setTuKhoaTimKiem,
}: {
  tuKhoaTimKiem: string;
  setTuKhoaTimKiem: React.Dispatch<React.SetStateAction<string>>;
}) {
  const [tuKhoa, setTuKhoa] = React.useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const handleEventSearch = () => {
    setTuKhoaTimKiem(tuKhoa);
  };
  const handleEventSearchEmpty = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTuKhoa(e.target.value);
    if (e.target.value === "") {
      setTuKhoaTimKiem("");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        {/* Logo */}
        <a className="navbar-brand fw-bold" href="#">
          📚 Bookstore
        </a>

        {/* Button mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Menu */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" href="#">
                Trang chủ
              </a>
            </li>

            {/* Thể loại */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Thể loại sách
              </a>

              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="#">
                    Tiểu thuyết
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Kinh tế
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Lập trình
                  </a>
                </li>
              </ul>
            </li>

            {/* Quy định */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Quy định bán hàng
              </a>

              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="#">
                    Chính sách đổi trả
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Chính sách vận chuyển
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">
                Liên hệ
              </a>
            </li>
          </ul>

          {/* Search */}
          <div className="d-flex me-3">
            <input
              ref={inputRef}
              value={tuKhoa}
              onChange={handleEventSearchEmpty}
              className="form-control me-2"
              type="search"
              placeholder="Tìm sách..."
              onKeyUp={(e) => e.which === 13 && handleEventSearch()}
            />
            <button
              className="btn btn-outline-primary"
              type="button"
              onClick={handleEventSearch}
            >
              Tìm
            </button>
          </div>

          {/* Icon */}
          <div className="d-flex align-items-center">
            <a className="nav-link me-3" href="#">
              <i className="fas fa-shopping-cart"></i>
            </a>

            <a className="nav-link" href="#">
              <i className="fas fa-user"></i>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
