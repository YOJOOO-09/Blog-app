import React , {useEffect, useState} from 'react'
import appwriteService from '../'
import {Container} from '../Components/Container/Container'
import {PostCard} from '../Components/Postcard';



function Home() {
    const [posts, setPosts] = useState([])
    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
             if  (posts) {
            setPosts(posts.documents)
             }


        })
    }, [])

    if (posts.length === 0) {
    }
    return(
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((posts) =>
                    <div key={posts.$id} className='p-2 w-1/4'>

                        <PostCard {...posts} />
                    </div>
                )}
                </div>
            </Container>



        </div>
    )
        
    }





export default Home