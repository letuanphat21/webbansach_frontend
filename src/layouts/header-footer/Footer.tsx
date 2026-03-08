function Footer() {
  return (
    <footer className="bg-light py-4">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5>Bookstore</h5>
            <p>Chúng tôi cung cấp những cuốn sách hay nhất với giá tốt nhất.</p>
          </div>
          <div className="col-md-6">
            <h5>Liên hệ</h5>
            <p>Email: info@bookstore.com</p>
            <p>Điện thoại: 123-456-7890</p>
          </div>
        </div>
        <hr />
        <p className="text-center">
          &copy; 2023 Bookstore. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
