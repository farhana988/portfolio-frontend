import SidebarWrapper from "@/components/modules/dashboard/sidebar/SidebarWrapper";
import PrivateRoute from "@/components/route/PrivateRoute";

const DashboardLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <PrivateRoute>
      <div
        className="min-h-screen flex flex-col lg:flex-row mx-auto max-w-[1600px] 
      shadow-2xl"
      >
        <SidebarWrapper />
        <section className="flex-1 ">{children}</section>
      </div>
    </PrivateRoute>
  );
};

export default DashboardLayout;
