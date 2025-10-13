import SidebarWrapper from "@/components/modules/dashboard/sidebar/SidebarWrapper";

const DashboardLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row mx-auto max-w-[1600px] 
      shadow-2xl"
    >
      <SidebarWrapper />
      <section className="flex-1 px-5 bg-white">{children}</section>
    </div>
  );
};

export default DashboardLayout;
