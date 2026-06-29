import AddElephant from "../components/AddElephant";

export default function AddPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black-100">
      <div className="bg-white text-black shadow-2xl rounded-xl p-12 w-[600px]">
        <AddElephant />
      </div>
    </div>
  );
}
