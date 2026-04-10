import { useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";
function App() {
  const [bool, setBool] = useState(false);
  return (
    <>
      {bool && (
        <Alert
          onClose={() => {
            setBool(false);
          }}
        >
          HI!
        </Alert>
      )}
      <Button
        onClick={() => {
          setBool(true);
        }}
      >
        Hide Alert!
      </Button>
    </>
  );
}

export default App;
