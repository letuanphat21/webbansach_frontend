import { useEffect, useState } from "react";
import SachModel from "../../../models/SachModel";
import { lay3SachMoiNhat } from "../../../api/SachAPI";
import AnhCarasoul from "./CarasoulItem";
import CarasoulItem from "./CarasoulItem";

function Carasoul() {
  const [dachSach3QuyenSachMoi, setDachSach3QuyenSachMoi] = useState<
    SachModel[]
  >([]);
  useEffect(() => {
    lay3SachMoiNhat()
      .then((data) => {
        setDachSach3QuyenSachMoi(data.sachModel);
      })
      .catch((error) => {
        console.error("Lỗi khi lấy sách mới nhất:", error);
      });
  }, []);
  return (
    <div id="carouselExample" className="carousel slide mt-2 mb-2">
      <div className="carousel-inner">
        {dachSach3QuyenSachMoi.map((sach) => (
          <div className="carousel-item active" key={sach.maSach}>
            <CarasoulItem maSach={sach.maSach} />
          </div>
        ))}
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}

export default Carasoul;
