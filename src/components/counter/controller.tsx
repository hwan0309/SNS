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
      <Button onClick={decrease}>-</Button>
      <Button onClick={increase}>+</Button>
    </div>
  );
}
