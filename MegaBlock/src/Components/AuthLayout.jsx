import React, { useEffect, useState} from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Protected({ children, authentaction = true }) {
  const navigate = useNavigate();
  const [loader, setloader] = useState(true)


  // Keep your key name as-is; change to .status if your slice uses lowercase
  const authStatus = useSelector((state) => state.auth.Status);

  useEffect(() => {
    // let authValue = authStatus === true? true : false
    // Don't redirect until we actually know the auth status
    if(authentaction && authStatus !== authentaction) {
      navigate("/login")

    } else if(!authentaction && authStatus !==
      authentaction) {
        navigate("/")
      }
setloader(false)
  }, [authStatus,navigate,authentaction])
  return loader ? <h1>Loading....</h1> : <>{children} </>
  }

  