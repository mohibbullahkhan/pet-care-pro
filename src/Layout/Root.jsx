import React from "react";
import Navbar from "../Component/Navbar";
import { Outlet, useNavigation } from "react-router";
import Loading from "../Pages/Loading";

const Root = () => {
  const { state } = useNavigation();
  return (
    <div>
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
      </main>
    </div>
  );
};

export default Root;
