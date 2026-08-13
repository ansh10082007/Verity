import { createContext,useContext, useState } from "react";
import api from '../api/api';

const filterContext = createContext();

const filterProvider = ({children}) =>{
    const [selectedCity,setSelectedCity] = useState(null);
    const [selectedArea,setSelectedArea] = useState(null);  
    const [selectedPropertyType,setSelectedPropertyType] = useState(null);
    const [budget,setBudget] = useState(null);

    const [filteredBuildings,setFilteredBuildings] = useState(null);


    useEffect(()=>{
        const fetchBuildingsbyFiltering = () => {
            try{
                const response = await api.get(`/buildings?city=${selectedCity}&area=${selectedArea}&maxPrice=${budget}`);
                setFilteredBuildings(response);
            }catch(error){
                console.log(error);
            }
        }
    },[])


    return <filterContext.Provider value={{selectedCity,setSelectedCity,
        selectedArea,setSelectedArea,
        selectedPropertyType,setSelectedPropertyType,
        budget,setBudget,
        filteredBuildings,setFilteredBuildings
    }}
    >
        {children}
    </filterContext.Provider>
}

export {filterContext,filterProvider};