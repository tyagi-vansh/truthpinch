import { Routes, Route } from "react-router-dom";

import Home     from "./pages/Home/Home";
import Article  from "./pages/Article/Article";
import Category from "./pages/Category/Category";
import Video    from "./pages/Video/Video";

function App() {
  return (
    <Routes>
      {/* Static routes first — before param routes */}
      <Route path="/"               element={<Home />}     />
      <Route path="/category/video" element={<Video />}    />
      <Route path="/video"          element={<Video />}    />

      {/* Param routes */}
      <Route path="/news/:slug"     element={<Article />}  />
      <Route path="/category/:slug" element={<Category />} />
    </Routes>
  );
}

export default App;
