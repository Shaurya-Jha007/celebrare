import usePhotosHook from "./hooks/usePhotosHook";
import spinner from "../public/Infinity@1x-1.0s-200px-200px.svg";

function App() {
  const { photos, error, loading } = usePhotosHook(
    "https://picsum.photos/v2/list?limit=30",
  );

  console.log(photos, error, loading);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <img src={spinner} alt="Loading spinner..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-red-600">
            Something went wrong
          </h1>
          <p className="mt-2 text-red-500">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <h1 className="text-2xl font-semibold text-green-600">
        This page is running!!!
      </h1>
    </div>
  );
}

export default App;
