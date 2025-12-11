import React from 'react'
import master from '../assets/1.jpg'
import theri from '../assets/2.jpg'
import bigil from '../assets/3.jpg'
const Cards = () => {
    const gets=[{id:1,img:master ,movie:"master",hero:"vijay"},
        {id:2,img:theri ,movie:"theri",hero:"vijay"},
        {id:3,img:bigil ,movie:"bigil",hero:"vijay"}
    ]
  return (

    <>
    <div className="selection">

    {gets.map((e)=>(
         <div className='select2'key={e.id}>
            <img className='pic' src={e.img} alt={e.img}/>
            <h1>{e.movie}</h1>
            <p>{e.hero}</p>
            <div className='center'><button className="click">GETTICKETS</button></div>

        </div>

    ))}
    </div>
    </>
  )
}

export default Cards