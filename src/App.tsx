import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Posts from "./pages/Posts";
import SinglePost from "./pages/SinglePost";
import NewPost from "./pages/NewPost";
import EditPost from "./pages/EditPost";
import About from "./pages/About";
import Contacts from "./pages/Contacts";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Posts />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:id" element={<SinglePost />} />
          <Route path="/posts/:id/edit" element={<EditPost />} />
          <Route path="/new-post" element={<NewPost />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
