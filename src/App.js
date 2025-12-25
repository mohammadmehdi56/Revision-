import './App.css';
import Header from './components/Headers.jsx';
import Todoitem from './components/Todoitem.jsx';
import Button from './components/Button.jsx';
import "./style.css"
import CounterComponent from './components/CounterComponent.jsx';


function App() {
  return (
    <div className="todo-container">
      <Header head="Todo List" />
      <Todoitem completed={true} text="sleep" />
      <Todoitem text="eat" />
      <Todoitem text="drink" />
      <Todoitem text="playing" />
      <Button />

      <CounterComponent />
    </div>

  );
}
export default App;

