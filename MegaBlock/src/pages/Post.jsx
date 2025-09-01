import React, { useEffect, useState } from "react";
import appwriteService from "../appWrite/config";
import  Container  from "../Components/Container/Container";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "../Components/Button";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  // If your state shape is { user: { userData: {...} } }, select userData:
  const userData = useSelector((state) => state.user?.userData);

  const isAuthor = !!(post && userData && post.userId === userData.$id);

  useEffect(() => {
    if (!slug) {
      navigate("/");
      return;
    }

    let isMounted = true;

    appwriteService.getPostBySlug(slug).then((fetched) => {
      if (!isMounted) return;
      if (fetched) setPost(fetched);
      else navigate("/");
    });

    return () => {
      isMounted = false;
    };
  }, [slug, navigate]);

  const deletePost = async () => {
    if (!post) return;
    const ok = await appwriteService.deletePost(post.$id);
    if (ok) {
      try {
        if (post.featuredImage) {
          await appwriteService.deleteFile(post.featuredImage);
        }
      } catch {
        // non-fatal
      }
      navigate("/");
    }
  };

  if (!post) return null;

  return (
    <div className="py-8">
      <Container>
        <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
          {post.featuredImage ? (
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="rounded-xl max-h-96 object-cover"
            />
          ) : null}

          {isAuthor && (
            <div className="absolute top-2 right-2 flex space-x-2">
              <Link to={`/edit/${post.slug}`}>
                <Button>Edit</Button>
              </Link>
              <Button onClick={deletePost}>Delete</Button>
            </div>
          )}
        </div>

        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>

        {/* Optional: show meta info */}
        {/* <p className="text-sm text-gray-500 mb-4">
          By {post.authorName ?? "Unknown"} • {new Date(post.$createdAt).toLocaleDateString()}
        </p> */}

        <div className="prose max-w-none">
          {post.content ? parse(post.content) : null}
        </div>
      </Container>
    </div>
  );
}
