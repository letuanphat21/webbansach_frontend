import { useEffect, useState } from "react";
import SachModel from "../../../models/SachModel";
import HinhAnhModel from "../../../models/HinhAnhModel";
import { layToanBoAnhCuaMotQuyenSach } from "../../../api/HinhAnhAPI";

function BookProps({ book }: { book: SachModel }) {
  const [danhSachHinhAnh, setDanhSachHinhAnh] = useState<HinhAnhModel[]>([]);

  useEffect(() => {
    layToanBoAnhCuaMotQuyenSach(book.maSach)
      .then((data) => {
        setDanhSachHinhAnh(data);
      })
      .catch((error) => {
        console.error("Lỗi khi lấy hình ảnh:", error);
      });
  }, []);
  return (
    <div className="col-3 mb-4" key={book.maSach}>
      <div className="card h-100 shadow-sm book-card">
        {/* IMAGE */}
        <img
          src={
            danhSachHinhAnh.length > 0
              ? danhSachHinhAnh[0].duLieuHinhAnh
              : "https://picsum.photos/200/300"
          }
          className="card-img-top"
          alt={book.tenSach}
          height={350}
        />

        <div className="card-body d-flex flex-column">
          {/* TITLE */}
          <h6 className="card-title">{book.tenSach}</h6>

          {/* DESCRIPTION */}
          <p className="card-text small text-muted">{book.moTa}</p>

          {/* RATING */}
          <div className="text-warning mb-2">★★★★☆</div>

          {/* PRICE */}
          <div className="mb-2">
            <span className="text-danger fw-bold me-2">${book.giaBan}</span>

            <span className="text-muted text-decoration-line-through small">
              ${book.giaNiemYet}
            </span>
          </div>

          {/* BUTTONS */}
          <div className="mt-auto d-flex justify-content-between">
            <button className="btn btn-outline-danger btn-sm">❤️</button>

            <button className="btn btn-primary btn-sm">🛒 Add</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookProps;
