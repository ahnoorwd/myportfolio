import { createBrowserRouter } from "react-router";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Skills from "../Pages/SkillsSection ";
import Project from "../Pages/Projects";
import Certificate from "../Pages/Certificate";
import Education from "../Pages/Education";
import Contact from "../Pages/Contact";
import SkillsSection from "../Pages/SkillsSection ";
import FrontendSkills from "../Pages/FrontendSkills ";
import BackendSkills from "../Pages/BackendSkills ";
import ProgrammingLanguages from "../Pages/ProgrammingLanguages ";
import CoreSkills from "../Pages/CoreSkills";
import Projects from "../Pages/Projects";
import Alllabreports from "../Pages/Alllabreports";
// import LatestNews from "../Pages/LatestNews";
import HireMe from "../Pages/HireMe";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    children: [
      {
        path: "/",
        element:<Home></Home>,
      },
      {
        path:'/about',
        element:<About></About>
      },
      {
        path:'/skills',
        element:<SkillsSection></SkillsSection>
      },
      {
        path:'/project',
        element:<Projects></Projects>
      },
      {
        path:'/certificates',
        element:<Certificate></Certificate>
      },
      {
        path:'/education',
        element:<Education></Education>
      },
      {
        path:'/contact',
        element:<Contact></Contact>
      },
      {
        path:'/frontend',
        element:<FrontendSkills></FrontendSkills>
      },
      {
        path:'/backend',
        element:<BackendSkills></BackendSkills>
      },
      {
        path:'/programing',
        element:<ProgrammingLanguages></ProgrammingLanguages>
      },
      {
        path:'/coreskills',
        element:<CoreSkills></CoreSkills>
      },
      {
        path:'/alllabreports',
        element:<Alllabreports></Alllabreports>
      },
      // {
      //   path:'/LatestNews',
      //   element:<LatestNews></LatestNews>
      // },
      {
        path:'/hire-me',
        element:<HireMe></HireMe>
      },
      
   
    ],
    
  },
]);
