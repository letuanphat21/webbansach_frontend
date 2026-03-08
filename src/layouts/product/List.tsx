import { useEffect, useState } from "react";
import BookProps from "./components/BookProps";
import { layToanBoSach, timKiemSach } from "../../api/SachAPI";
import SachModel from "../../models/SachModel";
import PhanTrang from "../utils/PhanTrang";

function List({ tuKhoaTimKiem }: { tuKhoaTimKiem: string }) {
  const [books, setBooks] = useState<SachModel[] | []>([]);
  const [loading, setLoading] = useState(false);
  const [trangHienTai, setTrangHienTai] = useState(1);
  const [tongSoTrang, setTongSoTrang] = useState(0);
  useEffect(() => {
    setLoading(true);
    // Gọi API để lấy dữ liệu sách
    if (tuKhoaTimKiem.trim() !== "") {
      timKiemSach(tuKhoaTimKiem, trangHienTai - 1)
        .then((books) => {
          setBooks(books.sachModel);
          setTongSoTrang(books.tongSoTrang);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Lỗi khi tìm kiếm sách:", error);
          setLoading(false);
        });
    } else {
      layToanBoSach(trangHienTai - 1)
        .then((books) => {
          setBooks(books.sachModel);
          setTongSoTrang(books.tongSoTrang);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Lỗi khi lấy dữ liệu sách:", error);
          setLoading(false);
        });
    }
  }, [trangHienTai, tuKhoaTimKiem]);
  return (
    <div className="container">
      <div className="row mt-4">
        {books.length > 0 ? (
          books.map((book) => {
            return <BookProps key={book.maSach} book={book} />;
          })
        ) : (
          <div className="text-center mt-3">Không tìm thấy sách nào.</div>
        )}
      </div>

      {loading && <div className="text-center mt-3">Đang tải...</div>}
      <div className="d-flex justify-content-center mt-4">
        <PhanTrang
          trangHienTai={trangHienTai}
          tongSoTrang={tongSoTrang}
          setTrangHienTai={setTrangHienTai}
        />
      </div>
    </div>
  );
}

export default List;
