import React from "react";
import Navbar from "../Component/Navbar";
import { Outlet, useNavigation } from "react-router";
import Loading from "../Pages/Loading";
import Footer from "../Component/Footer";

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
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default Root;
