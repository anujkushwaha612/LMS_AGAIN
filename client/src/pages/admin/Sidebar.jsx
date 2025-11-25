import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Tooltip, TooltipContent } from "@radix-ui/react-tooltip";
import React from "react";
import { Calendar, ChartNoAxesColumn, Home, Inbox, LayoutDashboardIcon, Search, Settings, SquareLibrary } from "lucide-react";
import { Link, Outlet } from "react-router-dom";

const items = [
  {
    title: "Dashboard",
    url: "dashboard",
    icon: ChartNoAxesColumn,
  },
  // {
  //   title: "Inbox",
  //   url: "#",
  //   icon: Inbox,
  // },
  {
    title: "Courses",
    url: "course",
    icon: SquareLibrary,
  },
  // {
  //   title: "Settings",
  //   url: "#",
  //   icon: Settings,
  // },
];

const DashboardSidebar = () => {
  return (
    <SidebarProvider >
      <Sidebar className="mt-16">
        <SidebarContent className="bg-[#202020]">
          <SidebarGroup>
            <div className="flex justify-between items-center">
              <Tooltip>
                <TooltipContent>
                  <p>Close Sidebar</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <SidebarGroupContent className="mt-4">
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton className="mb-2 text-[#969899] " asChild>
                      <Link to={item.url}>
                        <item.icon />
                        <span className="font-semibold text-md ">
                          {item.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <div className="mt-24 ml-2 md:ml-5  md:mr-5 lg:mr-7  w-screen">
        <Outlet/>
      </div>
    </SidebarProvider>
  );
};

export default DashboardSidebar;
