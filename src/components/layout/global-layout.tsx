import { Outlet } from "react-router";

export default function GlobalLayout() {
  return (
    <div>
      <header>header</header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
