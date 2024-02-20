import { Banner } from "./banner";
import { Benefits } from "./benefits";

export default function Page() {
  return (
    <div className="bg-black">
      <div className="container">
        <Banner />
        <Benefits />
      </div>
    </div>
  );
}
