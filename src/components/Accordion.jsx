import faq from "../API/faq.json"; 
import React, {useState, useEffect} from "react"; 
import { FAQ } from "./UI/faq"; 

export const Accordion = () => {

  const [data, setData] = useState([]);   
  const [activeId, setActiveId] = useState(false);

  useEffect(() => {
    setData(faq);
  }, []);

   const handleButton = (id) => {  
    setActiveId((prevId) => (prevId === id ? false : id ));
   }; 

  return<> 
  <h1> Accordion </h1>  
  <ul className="section-accordion">
  {
    data.map((curElem) => {
        return <FAQ  
        key={curElem.id}  
        curData = {curElem}   
        isActive = {activeId === curElem.id}
        onToggle={() => handleButton(curElem.id)}
        />
    })
  } 
  </ul>
  </>
};
