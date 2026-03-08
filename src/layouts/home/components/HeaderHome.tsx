import AnhGoc from "./AnhGoc";
import Banner from "./Banner";

function HeaderHome() {
  return (
    <div className="row">
      <div className="col-9">
        <Banner />
      </div>

      <div className="col-3 d-flex flex-column gap-3 justify-content-center align-items-center mt-4">
        <AnhGoc />
        <AnhGoc />
      </div>
    </div>
  );
}

export default HeaderHome;
