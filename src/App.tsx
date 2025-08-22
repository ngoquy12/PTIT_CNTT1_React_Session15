import { LayoutDashboard, LoaderCircle } from "lucide-react";
import "./App.css";
import BaseButton from "./components/base/button";

function App() {
  return (
    <>
      <BaseButton
        quyClick={() => console.log("Clicked")}
        size="small"
        htmlType="button"
      >
        <a href="https://getbootstrap.com/docs/5.0/components/buttons/">
          Button Primary
        </a>
      </BaseButton>
      <BaseButton size="large" />
      <BaseButton type="danger">Button danger</BaseButton>
      <BaseButton />
      <BaseButton />
      <BaseButton type="secondary" />

      <LayoutDashboard size={24} style={{ color: "red" }} />
      <LoaderCircle className="loader" />
    </>
  );
}

export default App;
