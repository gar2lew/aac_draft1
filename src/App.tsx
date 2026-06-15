import { AACProvider } from "@/context/AACContext";
import { Layout } from "@/components/Layout";
import { ErrorBoundary } from "@/components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <AACProvider>
        <Layout />
      </AACProvider>
    </ErrorBoundary>
  );
}

export default App;
