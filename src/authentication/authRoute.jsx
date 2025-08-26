import { useRouter } from "next/router";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const authRoute = (Component) => {
  return function ProtectedRoute() {
    const router = useRouter();
    const { user } = useSelector((state) => state?.userState);

    useEffect(() => {
      const userAuth = JSON.parse(localStorage.getItem("user"));
      if (!userAuth) {
        toast.warning("Authentication failed!");
        router.push("/");
      }
    }, [router]);

    return <>{user && <Component />}</>;
  };
};

export default authRoute;
