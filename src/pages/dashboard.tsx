import { useState } from 'react'
import DashboardContent from '../contents/DashboardContent.tsx'
import Header from '../reusable_components/header.tsx'

const dashboard = () => {

  const [query, setQuery] = useState("")

  return(
    <div className="App">
      <Header query={query} setQuery={setQuery}/>
      <DashboardContent/>
    </div>
  );
}

export default dashboard