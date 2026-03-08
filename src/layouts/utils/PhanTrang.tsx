function PhanTrang({
  trangHienTai,
  tongSoTrang,
  setTrangHienTai,
}: {
  trangHienTai: number;
  tongSoTrang: number;
  setTrangHienTai: React.Dispatch<React.SetStateAction<number>>;
}) {
  const danhSachTrang = [];

  if (trangHienTai == 1) {
    if (tongSoTrang > 3) {
      danhSachTrang.push(trangHienTai);
      danhSachTrang.push(trangHienTai + 1);
      danhSachTrang.push(trangHienTai + 2);
    }
  } else if (trangHienTai == tongSoTrang) {
    danhSachTrang.push(tongSoTrang - 2);
    danhSachTrang.push(tongSoTrang - 1);
    danhSachTrang.push(tongSoTrang);
  } else {
    if (trangHienTai - 2 > 0) {
      danhSachTrang.push(trangHienTai - 2);
    }
    danhSachTrang.push(trangHienTai - 1);
    danhSachTrang.push(trangHienTai);
    danhSachTrang.push(trangHienTai + 1);
    if (trangHienTai + 2 <= tongSoTrang) {
      danhSachTrang.push(trangHienTai + 2);
    }
  }
  return (
    <nav aria-label="Page navigation example">
      <ul className="pagination">
        <li className="page-item" onClick={() => setTrangHienTai(1)}>
          <a className="page-link">FirstPage</a>
        </li>
        {danhSachTrang.map((trang, index) => {
          return (
            <li
              className={`page-item ${trang === trangHienTai ? "active" : ""}`}
              key={index}
              onClick={() => setTrangHienTai(trang)}
            >
              <a className="page-link">{trang}</a>
            </li>
          );
        })}
        <li className="page-item" onClick={() => setTrangHienTai(tongSoTrang)}>
          <a className="page-link">LastPage</a>
        </li>
      </ul>
    </nav>
  );
}

export default PhanTrang;
