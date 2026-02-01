import { createFileRoute, Outlet } from "@tanstack/react-router";
import { BubbleBackground } from "@/components/animate-ui/components/backgrounds/bubble";

export const Route = createFileRoute("/(auth)")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="h-screen w-full flex justify-center items-center">
      <div className="max-w-87.5 w-full border rounded-lg shadow-md overflow-hidden">
        <div className="p-4">
          <Outlet />
        </div>

        <div className="w-full h-8.75 rounded-t-lg">
          <BubbleBackground interactive={true} />
        </div>
      </div>
    </div>
  );
}
