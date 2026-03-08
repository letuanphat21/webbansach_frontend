import banner from "../../../images/public/banner.jpg";

function Banner() {
  return (
    <div
      className="container mt-4 p-5 text-center rounded text-white"
      style={{
        backgroundImage: `url(${banner})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "300px",
        width: "100%",
      }}
    ></div>
  );
}

export default Banner;
