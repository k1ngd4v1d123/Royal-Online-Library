import { useState } from 'react'
import HomeContent from '../contents/HomeContent.tsx'
import Header from '../reusable_components/header.tsx'
import Footer from '../reusable_components/footer.tsx'

const home = () => {

  const [query, setQuery] = useState("");

  return(
    <div className="App">
      <Header query={query} setQuery={setQuery}/>
      <HomeContent query={query}/>
      <Footer/>
    </div>
  );
}

export default home