import { useEffect, useState } from "react";
import api from "./api/api";

type Customer = {
  id: number;
  name: string;
};

function App() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    api
      .get("/customers")
      .then(res => setCustomers(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Customers</h2>
      <ul>
        {customers.map(c => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
