import './App.scss';
import '@fontsource/inter/variable.css';
import ControlledForm from './components/RegisterForm/ControlledForm';
import UncontrolledForm from './components/RegisterForm/UncontrolledForm';

function App() {
  return (
    <div className="app">
      <UncontrolledForm />
      <ControlledForm />
    </div>
  );
}

export default App;
