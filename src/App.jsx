import { Routes ,Route} from "react-router-dom";
import Students from "./components/Students";
import View from "./components/View";
import Edit from "./components/Edit";
import Add from "./components/Add";
import Login from "./components/Login";


function App() {
 
  return (
    <div className="container">
     
    <Routes>
      <Route path="/" element={<Students/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/add" element={<Add/>} />
      <Route path="/:id" element={<View/>} />
<Route path="/:id/edit" element={<Edit/>} />
    </Routes>
      
    </div>
  );
}

export default App;