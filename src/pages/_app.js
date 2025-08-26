import store from "@/app/store";
import "@/styles/globals.css";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "react-query";
import { Slide, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Outfit} from "next/font/google";
import Head from "next/head";
import Navbar from "@/Nav-section/Navbar";
import Secondnavber from "@/Nav-section/Secondnavber";
import HomePageFooter from "@/components/homePage/HomePageFooter";

const outfit = Outfit({
  subsets: ["latin"], 
  weight: ["400", "600", "700"],
  display: "swap", 
});

const queryClient = new QueryClient();

export default function App({ Component, pageProps }) {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
          <>
          <Navbar/>
          <nav className=" sticky top-0 bg-white z-50">
            <Secondnavber />
          </nav>
          </>

        {/* Apply font globally */}
        <main className={outfit.className}>

          <ToastContainer
            position="top-center"
            autoClose={4000}
            hideProgressBar
            newestOnTop
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            transition={Slide}
            theme="light"
            toastStyle={{ minWidth: "400px" }} 

          />

          <Head >
            <link rel="icon" href="/logo-01.png" />
          </Head>
          <Component {...pageProps} />
          <HomePageFooter/>
        </main>
      </Provider>
    </QueryClientProvider>
  );
}