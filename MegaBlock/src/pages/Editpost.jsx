import React , { useEffect, useState}from 'react'
import {Container} from '../Components/Container/Container'
import { PostForm} from '../Components/Post-FORM/PostForm'
import { appwriteService } from '../services/appwriteService'
import { useNavigate, useParams } from 'react-router-dom'
import { AppwriteException } from 'appwrite'

function editpost() {
    const [post, setPost] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()


    useEffect(() => {
        if (!slug) {;
        appwriteService.getPost(slug).then((post) => {
          if (post) {
            setPost(post);
            } 
        }) 
    }
            else {      
                navigate('/createpost');  
            }

    }, [slug, navigate])

  return post ? ( 
    <div className='py-8'>
       < Container>

       <PostForm post = {post} />
       
       </Container>
    </div>
  ): null

}

export default editpost