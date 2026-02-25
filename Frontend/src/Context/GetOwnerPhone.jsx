import react , {useState, useEffect, useContext, createContext} from "react";

const GetOwnerDetailsContext = createContext();

export const GetOwnerDetailsProvider = ({children}) =>{
    const [getOwnerDetails, setGetOwnerDetails] = useState(null);

    useEffect(()=>{
        const storedData = localStorage.getItem("getOwnerDetails")
        if(storedData){
            setGetOwnerDetails(JSON.parse(storedData))
        }
    }, [])

    useEffect(()=>{
        if(getOwnerDetails){
            localStorage.setItem("getOwnerDetails", JSON.stringify(getOwnerDetails));

        }else {
            localStorage.removeItem("getOwnerDetails");
            }
        
    }, [getOwnerDetails])

    return (
    <GetOwnerDetailsContext.Provider value={{ getOwnerDetails, setGetOwnerDetails }}>
      {children}
    </GetOwnerDetailsContext.Provider>
  );
}

export const useGetOwnerDetails = () => useContext(GetOwnerDetailsContext)