import request from "./Request";
import SachModel from "../models/SachModel";

interface ResultSach {
  sachModel: SachModel[];
  trangHientai: number;
  tongSoTrang: number;
}

export async function laySach(duongDan: string): Promise<ResultSach> {
  const ketQua: ResultSach = { sachModel: [], trangHientai: 0, tongSoTrang: 0 };

  // Gọi API và cập nhật kết quả
  const response = await request(duongDan);
  const responseData = response._embedded.saches;
  const trangHienTai = response.page.number;
  const tongSoTrang = response.page.totalPages;

  for (const index in responseData) {
    ketQua.sachModel.push({
      maSach: responseData[index].maSach,
      tenSach: responseData[index].tenSach,
      giaBan: responseData[index].giaBan,
      giaNiemYet: responseData[index].giaNiemYet,
      moTa: responseData[index].moTa,
      soLuong: responseData[index].soLuong,
      tenTacGia: responseData[index].tenTacGia,
      trungBinhXepHang: responseData[index].trungBinhXepHang,
    });
  }

  ketQua.trangHientai = trangHienTai;
  ketQua.tongSoTrang = tongSoTrang;

  return ketQua;
}

export async function layToanBoSach(trangHienTai: number): Promise<ResultSach> {
  // Xác định endpoint của API
  const duongDan: string = `http://localhost:8080/sach?sort=maSach,desc&page=${trangHienTai}&size=5`;

  return laySach(duongDan);
}

export async function lay3SachMoiNhat(): Promise<ResultSach> {
  // Xác định endpoint của API
  const duongDan: string =
    "http://localhost:8080/sach?sort=maSach,desc&page=0&size=3";

  return laySach(duongDan);
}

export async function timKiemSach(
  tuKhoaTimKiem: string,
  trangHienTai: number,
): Promise<ResultSach> {
  let duongDan: string = `http://localhost:8080/sach?sort=maSach,desc&page=${trangHienTai}&size=5`;

  if (tuKhoaTimKiem.trim() !== "") {
    duongDan = `http://localhost:8080/sach/search/findByTenSachContainingIgnoreCase?tenSach=${tuKhoaTimKiem}&sort=maSach,desc&page=${trangHienTai}&size=5`;
  }

  return laySach(duongDan);
}
