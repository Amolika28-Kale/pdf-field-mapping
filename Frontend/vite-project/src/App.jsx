import { BrowserRouter, Routes, Route } from "react-router-dom";
import MappingPage from "./pages/MappingPage";
import ExecutivePage from "./pages/ExecutivePage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MappingPage />} />
        <Route path="/executive" element={<ExecutivePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
