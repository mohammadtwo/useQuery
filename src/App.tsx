import { RouterPages } from "./routers/route";
import { Context } from "./Service/context";
import QueryProvider from "./Service/queryProviderClient";

function App() {
  return (
    <>
      <QueryProvider>
        <Context>
          <RouterPages />
        </Context>
      </QueryProvider>
    </>
  );
}

export default App;
