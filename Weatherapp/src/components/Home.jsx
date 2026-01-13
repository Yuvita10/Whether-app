import React,{useState} from 'react'
import './Style.css'
    

function Home() {
  const [city , setCity] = useState();
  const [weather, setWeather] = useState()
  const api_key="f7032850ee8ae166eb18bef2f3ea0921"
 

  const handleInput = (event) =>{
      setCity(event.target.value)
    
  }

  const myFun = async () =>{
    try{
           const get = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`)
            setWeather(get);
    }
    catch(error)
    {
       console.log("error fetching weather data",error)
    }
   
  }
  myFun()
  return (
    <>
      
      <div className='container'>
         <div className='inputs'>
            <input placeholder='Enter City, Country' value={city} onChange={handleInput} />
            <button onClick={myFun}><p>search</p></button>
         </div>
        {/* {weather && 
        <>
        <div>
          <h3>{weather.data.name}</h3>
          <p>Temp is {weather.data.main.temp}</p>
        </div> */}
        
        {/* </>} */}
      </div>
      
    </>
  )
}

export default Home