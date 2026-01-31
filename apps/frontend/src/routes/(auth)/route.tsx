import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/(auth)")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="h-screen w-full flex">
      <div className="w-1/2 h-full">
        <Outlet />
      </div>
      <div className="w-1/2 h-full  bg-red-500"></div>
    </div>
  );
}
