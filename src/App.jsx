import "./App.scss";
import events from "./data/events.js";
import PageFooter from "./components/PageFooter/PageFooter.jsx"

//import ComponentDocs from "./pages/ComponentDocs/ComponentDocs.jsx";
import LandingPage from "./pages/LandingPage/LandingPage.jsx";
const App = () => {
   //return <ComponentDocs />;
//   const events= [
//   {
//     id: 1,
//     title: "Code Horizon",
//     date: "January 8",
//     time: "Thursday, January 8, 2025  |  7:00–9:00 PM",
//     description: "Join us for a future-forward summit exploring the next frontiers in AI, quantum computing, and decentralized infrastructure over drinks and light bites."
//   },
//   {
//     id: 2,
//     title: "StackFest",
//     date: "January 28",
//     time: "Saturday, January 28, 2025  |  10:00 AM–9:00 PM",
//     description: "Join us for a high-energy gathering for full-stack developers to code, connect, and collaborate on live build challenges. A full lunch and snacks will be served."
//   },
//   {
//     id: 3,
//     title: "GlitchMode Live",
//     date: "February 4",
//     time: "Thursday, February 4, 2025  |  7:00–9:00 PM",
//     description: "Designers and developers alike will join us for a live experimental tech/art hybrid event celebrating creative coding, generative art, and the beauty of bugs."
//   },
//    {
//     id: 4,
//     title: "Sync’d",
//     date: "February 8",
//     time: "Thursday, February 8, 2025  |  9:00 AM–5:00 PM",
//     description: "An all-day retreat for engineering leaders who want to explore alignment techniques, systems thinking, and cross-org velocity."
//   },
//    {
//     id: 5,
//     title: "Node & Beyond",
//     date: "March 16",
//     time: "Saturday, March 16, 2025  |  9:00 AM–5:00 PM",
//     description:"A one-day microconference where speakers will spend the day charting the evolution of JavaScript, serverless, and the edge ecosystem."
//   }
// ]; \
return (<>
    <LandingPage events={events} />
     <PageFooter></PageFooter>
  </>);

};

export default App;
