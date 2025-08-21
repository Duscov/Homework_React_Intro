import './App.css'
import Table from "./components/Table.jsx";
import Counter from "./components/Counter.jsx";
import Greeting from "./components/Greeting.jsx";

function App() {
  return (
    <>
      <h1 style={{color: "green"}}>Hello!</h1>
        <Table/>
        <Counter/>
        <Greeting/>
    </>
  )
}

export default App
