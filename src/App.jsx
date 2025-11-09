import { Provider } from "react-redux";
import store from "./redux/store";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";
import AppContent from "./components/AppContent";

function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <AppContent />

        {/* Toast Notifications */}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 2000,
            style: {
              background: "#1E293B",
              color: "#fff",
              borderRadius: "0.75rem",
              padding: "0.75rem 1.25rem",
              fontSize: "15px",
            },
            className: "animate-toast-slide",
          }}
        />
      </AuthProvider>
    </Provider>
  );
}

export default App;
