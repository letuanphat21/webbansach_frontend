class HinhAnhModel {
  maHinhAnh: number;
  tenHinhAnh?: string;
  duongDan?: string;
  laIcon?: boolean;
  duLieuHinhAnh?: string;

  constructor(
    maHinhAnh: number,
    tenHinhAnh?: string,
    duongDan?: string,
    laIcon?: boolean,
    duLieuHinhAnh?: string,
  ) {
    this.maHinhAnh = maHinhAnh;
    this.tenHinhAnh = tenHinhAnh;
    this.duongDan = duongDan;
    this.laIcon = laIcon;
    this.duLieuHinhAnh = duLieuHinhAnh;
  }
}

export default HinhAnhModel;
