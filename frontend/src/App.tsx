import { useEffect } from "react";
import MainLayout from "./layouts/MainLayout";
import "./assets/styles.css";

export default function App() {
  useEffect(() => {
    void import("./services/demoApp.js");
  }, []);

  return <MainLayout />;
}
