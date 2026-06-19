import axios from 'axios'
import React, { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'


  const deletefunction=(id)=>{       
axios.delete("http://localhost:3000/remove/"+id)
        .then((res)=>{
        alert(res.data)
    })
    }



  const updatefn=(id)=>{       
axios.put("http://localhost:3000/edit/"+id)
        .then((res)=>{
        alert(res.data)
    })
    }




const View = () => {
    const[student,setstudent]=useState([])

    axios.get("http://localhost:3000/view")
    .then((res)=>{
        setstudent(res.data)
    })


  return (
        <div  class="flex flex-col items-center p-4">
        <h2>View Students</h2>


        <table class="border border-gray-300">
            <tr>
                <th class="border p-2">Name</th>
                <th class="border p-2">Age</th>
                <th class="border p-2">Department</th>
                <th class="border p-2">Mark</th>
            </tr>
            {student.map((val)=>{
                return(
            <tr>
                <td class="border p-2">{val.name}</td>
                <td class="border p-2">{val.age}</td>
                <td class="border p-2">{val.dept}</td>
                <td class="border p-2">{val.mark}</td>
                
                 <td class="border p-2">               
<button class="bg-red-500 text-white
px-2 py-1 rounded" 
onClick={()=>{deletefunction(val._id)}} >delete</button>
 </td>


<td className="border p-2">
  <Link to={`/edit/${val._id}`}>
    <button className="bg-blue-500 text-white px-2 py-1 rounded">
      Update
    </button>
  </Link>
</td>

            </tr>



        
            )
            })}


        </table>
    </div>
  )
}


export default View
