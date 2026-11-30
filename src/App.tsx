import { RouterProvider } from "react-router-dom";
import { ApiProvider } from "./api/ApiProvider";
import { router } from "./routes/routes";

export default function App() {
  return (
    <div>
      <ApiProvider>
        <RouterProvider router={router} />
      </ApiProvider>
    </div>
  );
}
