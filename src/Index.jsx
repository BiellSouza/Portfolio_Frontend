import { Routes, Route } from "react-router-dom";

import Hero from "./Sessoes/Hero";
import About from "./Sessoes/About";
import Projects from "./Sessoes/Projects";

function Index() {
  return (
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route
        path="/sobre"
        element={
          <>
            <About />
            <Projects />
          </>
        }
      />
    </Routes>
  );
}

export default Index;
