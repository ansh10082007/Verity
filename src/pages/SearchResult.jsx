import React, { useEffect } from 'react'
import { filterContext } from '../context/filterContext';
import api from '../api/api';
import Card from '../components/Card';

const searchResult = () => {
  const {filteredBuildings} = useContext(filterContext);

  return (
    <div>
      <Navbar />
      <h1 className='text-slate-500'>Result</h1>
      <div className='w-full flex justify-center'>
        <div className='flex flex-wrap gap-10  justify-start '>
          {
            filteredBuildings.map((bldg) => (
              <Card
                key={bldg._id}
                bldg_img={bldg.image} 
                bldg_name={bldg.name}
                price={bldg.price}
                city={bldg.city} area={bldg.area}
                bldg_id={bldg._id}
                isLiked={likedBuildingsIds.includes(bldg._id)}
                />
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default searchResult
