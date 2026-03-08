import { useEffect, useState } from "react";
import HinhAnhModel from "../../../models/HinhAnhModel";
import { layMotAnhCuaMotSach } from "../../../api/HinhAnhAPI";

function AnhCarasoul({ maSach }: { maSach: number }) {
  const [Anh, setAnh] = useState<HinhAnhModel>();

  useEffect(() => {
    layMotAnhCuaMotSach(maSach)
      .then((data) => {
        setAnh(data[0]);
      })
      .catch((error) => {
        console.error("Lỗi khi lấy hình ảnh:", error);
      });
  }, []);

  return (
    <img
      src={Anh?.duLieuHinhAnh}
      className="d-block w-100 "
      style={{ height: "300px", objectFit: "cover" }}
      alt="..."
    />
  );
}

export default AnhCarasoul;
