import AuthProvider from "./contexts/auth/AuthProvider";
import { RouterProvider } from "react-router-dom";
import { ApiProvider } from "./api/ApiProvider";
import { router } from "./routes/routes";

export default function App() {
  return (
    <div>
      <ApiProvider>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </ApiProvider>
    </div>
  );
}
