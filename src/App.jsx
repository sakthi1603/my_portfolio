import { Header } from "./component/Header"
import ReactDOM from 'react-dom/client';
import { BrowserRouter,Routes, Route } from "react-router-dom";
import { Education } from "./Education";
import { Projects } from "./Projects";

import { Contact } from "./Contact";
import { PageTransition } from "./component/ui/PageTransition";
import { StairTransition } from "./component/ui/StairTransition";
import { Children } from "react";
import { Home } from "./Home";
import { About } from "./About";
import { Skills } from "./Skills";

function App() {
 

  return (
    <>
    <BrowserRouter>
      {/* <div className=" sm:[640px] md:[786px] lg:[1024px] xl:[1280px] 2xl:[1536px] mx-auto"> */}
      <div className="max-w-[1440px] mx-auto px-4">
      <Header  />
      <PageTransition/>
      
      <StairTransition/>
      

      <main >
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/education" element={<Education/>} />
            <Route path="/skills" element ={<Skills/>}/>
            <Route path="/project" element={<Projects/>}/>
            <Route path="/about" element={<About/>} />
            <Route path="/contact" element={<Contact/>} />
          </Routes>
          
        </main>
        
      </div>
    </BrowserRouter>      
    </>
  )
}

export default App
