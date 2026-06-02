import { Loader } from "@/components/Loader";
import { Transition } from "@/components/Transition";
import { HomePage } from "@/components/HomePage";

export default function Page() {
  return (
    <>
      <Loader />
      <Transition />
      <HomePage />
    </>
  );
}
