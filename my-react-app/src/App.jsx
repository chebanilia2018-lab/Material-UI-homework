import Header from './components/Header';
import Form from './components/Form';
import Card from './components/Card';

function App() {

  const appTitle = "Student React App";
  const description = "Example project using React and Ant Design components";

  return (
    <div>
      <Header title={appTitle} />
      <Card text={description} />
      <Form />
    </div>
  );
}

export default App;