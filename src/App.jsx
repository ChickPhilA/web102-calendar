import './App.css';
import Calendar from './components/Calendar';

const App = () => {

  return (
    <div className="App">
      <h1> Phil's Calendar </h1>
      <h2> My schedule for this current week. </h2>
      <Calendar/>
    </div>
  )
}

export default App