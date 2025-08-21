import "./App.css";
import Exersice01 from "./components/PTIT_CNTT1_IT104_Session14_Bai01/Exersice01";
import Notification from "./components/PTIT_CNTT1_IT104_Session14_Bai02/Notification";
import Company from "./components/PTIT_CNTT1_IT104_Session14_Bai03/Company";
import Slogan from "./components/PTIT_CNTT1_IT104_Session14_Bai04/Slogan";
import ProductForm from "./components/PTIT_CNTT1_IT104_Session14_Bai05/ProductForm";
import GenderForm from "./components/PTIT_CNTT1_IT104_Session14_Bai06/GenderForm";
import RegisterForm from "./components/PTIT_CNTT1_IT104_Session14_Bai07/RegisterForm";
import LoginForm from "./components/PTIT_CNTT1_IT104_Session14_Bai08/LoginForm";

function App() {
  return (
    <div>
      <Exersice01 />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Notification />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Company />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Slogan />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <ProductForm />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <GenderForm />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <RegisterForm />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <LoginForm />
    </div>
  );
}

export default App;
