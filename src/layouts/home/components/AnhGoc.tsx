import AnhNho1 from "../../../images/public/hpn_3.webp";
function AnhGoc() {
  return (
    <img
      src={AnhNho1}
      alt="Ảnh nhỏ 1"
      style={{
        height: "140px",
        width: "100%",
        objectFit: "cover",
        borderRadius: "8px",
      }}
    />
  );
}

export default AnhGoc;
