import Cool from "./components/Cool";
import Hello from "./components/Hello";

function App() {
  return (
    <div>
      <Cool />
      <Hello />
    </div>
  );
}
function Hello() {
  return (
    <div>
      {Array.from({ length: 5 }, (_, index) => (
        <h2 key={index}>Hello, User!</h2>
      ))}
    </div>
  );
}

export default App;