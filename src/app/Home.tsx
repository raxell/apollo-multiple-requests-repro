import { UserInfo1 } from "@/components/UserInfo1";
import { UserInfo2 } from "@/components/UserInfo2";

export default function Home() {
  return (
    <div className="bg-gray-100 mx-auto">
      <div className="bg-white px-4 py-8 rounded-lg shadow-xl w-full text-center mb-8">
        <UserInfo1 />
        <UserInfo2 />
      </div>
    </div>
  );
}
