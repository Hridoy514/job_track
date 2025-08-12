import { createBrowserRouter } from "react-router";
import NotFound from './../Pages/NotFound';
import Root from "../Pages/Root";
import Home from "../Pages/Home";
import CompanyList from './../Components/CompanyList';
import CompanyDetails from './../Pages/CompanyDetails';
import AboutSection from './../Pages/AboutSection';
import Career from './../Pages/Career';
import TopEmployers from './../Pages/TopEmployers';
import Login from './../Pages/Login';
import Register from './../Pages/Register';
import MyProfile from './../Pages/MyProfile';
import ForgotPassword from './../Pages/ForgetPassword';
import HowItWorks from './../Pages/HowItWorks';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <NotFound></NotFound>,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path: "/HowItWorks",
        Component: HowItWorks,
      },
      {
        path: "/companies",
        Component: CompanyList,
      },
      {
        path: "/companies/:id",
        Component: CompanyDetails,
      },
      {
        path: "/aboutUs",
        Component: AboutSection,
      },
      {
        path: "/career",
        Component: Career,
      },
      {
        path: "/TopEmployers",
        Component: TopEmployers,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/forgot-password",
        Component: ForgotPassword,
      },
      {
        path: "/profile",
        Component: MyProfile,
      },
    ],
  },
]);

export default router;