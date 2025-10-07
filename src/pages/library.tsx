import { useState } from 'react'
import LibraryContent from '../contents/LibraryContent.tsx'
import Header from '../reusable_components/header.tsx'
import Footer from '../reusable_components/header.tsx'

const Library = () => {

  const [query, setQuery] = useState("");

  return(
    <div className="App">
      <Header query={query} setQuery={setQuery}/>
      <LibraryContent query={query}/>
      <Footer/>
    </div>
  );
}

export default Library