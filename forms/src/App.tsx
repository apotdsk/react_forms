import './App.scss';
import '@fontsource/inter/400.css';
import ControlledForm from './components/RegisterForm/ControlledForm';
import UncontrolledForm from './components/RegisterForm/UncontrolledForm';
import ReactHookForm from './components/RegisterForm/FormHook';

function App() {
  return (
    <div className="page">
      <div className="app">
        <UncontrolledForm />
        <ControlledForm />
        <ReactHookForm />
      </div>
    </div>
  );
}

export default App;
