import { Button } from "@/components/ui/button";
import {
  useCountStore,
  useIncreaseCount,
  useDecreaseCount,
} from "@/store/count";

export default function Controller() {
  const increase = useIncreaseCount();
  const decrease = useDecreaseCount();

  return (
    <div>
      <Button onClick={increase}>-</Button>
      <Button onClick={decrease}>+</Button>
    </div>
  );
}
