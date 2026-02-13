import './App.css';
import CounterButton from './components/counter/Counter';

function App() {
  return (
    <div className="App">
      {/* <PlayingWithProps property1="value1" property2="value2"/> */}
      <CounterButton/>
    </div>
  );
}

// function PlayingWithProps({property1, property2}) {
//   return (
//     <div>Props: {property1}, {property2}</div>
//   )
// }
export default App;
