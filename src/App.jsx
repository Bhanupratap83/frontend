import { BrowserRouter} from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminNavbar from "./Admin/AdminNavbar";
import CustomerNavbar from "./Customer/CustomerNavbar";
import AgentNavbar from "./Agent/AgentNavbar";
import { AuthProvider, useAuth } from "./contextapi/AuthContext";

function AppContent() {
  const { isAdminLoggedIn, isCustomerLoggedIn, isAgentLoggedIn } = useAuth();

  return (
    <BrowserRouter>
      {
        isAdminLoggedIn ? <AdminNavbar /> :
        isCustomerLoggedIn ? <CustomerNavbar /> :
        isAgentLoggedIn ? <AgentNavbar /> :
        <Navbar />
      }
    </BrowserRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
