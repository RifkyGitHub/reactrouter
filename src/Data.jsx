import { Outlet } from "react-router-dom";

const Data = () => {
  return (
    <div>
      <h1>Halaman Data</h1>
      <Outlet />
    </div>
  );
};

export default Data;