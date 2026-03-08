import List from "../product/List";
import Carasoul from "./components/Carasoul";
import HeaderHome from "./components/HeaderHome";

function Home({ tuKhoaTimKiem }: { tuKhoaTimKiem: string }) {
  return (
    <div className="container mt-4 mb-4">
      <HeaderHome />
      <Carasoul />
      <List tuKhoaTimKiem={tuKhoaTimKiem} />
    </div>
  );
}

export default Home;
