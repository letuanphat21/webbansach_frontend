import HinhAnhModel from "../models/HinhAnhModel";
import request from "./Request";

async function layAnhCuaMotSach(duongDan: string): Promise<HinhAnhModel[]> {
  const ketQua: HinhAnhModel[] = [];

  // Gọi API và cập nhật kết quả
  const response = await request(duongDan);
  const responseData = response._embedded.hinhAnhs;

  for (const index in responseData) {
    ketQua.push({
      maHinhAnh: responseData[index].maHinhAnh,
      tenHinhAnh: responseData[index].tenHinhAnh,
      duongDan: responseData[index].duongDan,
      laIcon: responseData[index].laIcon,
      duLieuHinhAnh: responseData[index].duLieuAnh,
    });
  }

  return ketQua;
}

export async function layToanBoAnhCuaMotQuyenSach(
  maSach: number,
): Promise<HinhAnhModel[]> {
  const ketQua: HinhAnhModel[] = [];

  // Xác định endpoint của API
  const duongDan: string = `http://localhost:8080/sach/${maSach}/danhSachHinhAnh`;

  return layAnhCuaMotSach(duongDan);
}

export async function layMotAnhCuaMotSach(
  maSach: number,
): Promise<HinhAnhModel[]> {
  const duongDan: string = `http://localhost:8080/sach/${maSach}/danhSachHinhAnh?sort=maHinhAnh,asc&page=0&size=1`;

  return layAnhCuaMotSach(duongDan);
}
