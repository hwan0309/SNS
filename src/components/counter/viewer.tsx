import { useCount, useCountStor } from "@/sotre/count";

export default function Viewer() {
  const count = useCount();

  return <div>{count}</div>;
}
