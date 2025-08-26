import React, { memo, useEffect, useState } from "react";
let temp;
function LocationFetcher() {

  const [add, setAdd] = useState(temp)
  const [isLoad, setisLoad] = useState(false)
  useEffect(() => {
    if (!temp) {
      try {
        setisLoad(true)
        navigator.geolocation.getCurrentPosition(async (pos) => {
          const { latitude, longitude } = pos.coords;
          const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`;
          let res = await fetch(url)
          let data = await res.json()
          temp = data.address
          setAdd(data.address)
        })
      } catch (error) {
        console.log(error);

      } finally{
        setisLoad(false)

      }
    }
  }, [])
  

  return (
    <>

      {
        isLoad ? <div className="w-4 h-4   border-2 border-t-2 border-blue-500  border-t-transparent rounded-full animate-spin"></div> : (add && <div className="border-b-2">{add?.state_district},{add?.country}-{add?.postcode}</div>)
      }
      {(!add && !isLoad) && <p className="text-sm">Please Select</p>}
    </>
  )
}

export default memo(LocationFetcher);