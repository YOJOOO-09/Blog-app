import React from "react";
import appwriteService from '../appWrite/config'
import {Link} from 'react-router-dom'

function Postcard({$id, title, featuredImage}) {
  return (
    <link to={`/post/${$id}`}>
        <div className="w-full bg-grey-100 rounded-xl p-4">
            <div className="w-full justify-center mb-4">
                <img src={appwriteService.getFilePreview (featuredImage)} alt={title} 
                className="rounded-xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        </div>
    </link>
  )
}

export default Postcard