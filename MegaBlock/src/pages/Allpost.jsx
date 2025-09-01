import React, { useEffect, useState } from 'react'
import PostCard from '../Components/Postcard'
import Container from '../Components/Container/Container'
import appwriteService  from'../../src/appWrite/config'
import { useNavigate } from 'react-router-dom'

function Allpost() {

    const [posts, setPosts] = React.useState([]);
    useEffect(() => {}, [])
    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    })
  return (
    <div className='w-full py-8'>
        <Container>
       <div className='flex flex-wrap'>
        {posts.map((post) => (
          <div key={post.$id} className="w-full md:w-1/2 lg:w-1/3 p-4">
            <PostCard post={post} />
          </div>
        ))}
       </div>
      
          </Container>
    </div>
  )
}

export default Allpost