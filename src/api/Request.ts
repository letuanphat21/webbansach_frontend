async function request(duongDan: string) {
  //Truy vấn đến đường dẫn
  const response = await fetch(duongDan);

  //Nếu bị trả về lỗi
  if (!response.ok) {
    throw new Error(`Không thể truy cập ${duongDan}: ${response.statusText}`);
  }

  //Nếu trả về ok
  return response.json();
}
export default request;
