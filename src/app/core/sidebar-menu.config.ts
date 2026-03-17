export interface SidebarItem {
  label: string;
  icon?: string;
  route?: string;
  children?: SidebarItem[];
}

export const SIDEBAR_MENU: SidebarItem[] = [
  {
    label: 'Dashboard',
    icon: 'pi pi-chart-line',
    route: '/dashboard'
  },
  {
    label: 'Staff Management',
    icon: 'pi pi-users',
    children: [
      {
        label: 'Staff',
        route: '/staff'
      },
      {
        label: 'Passenger',
        route: '/passenger'
      }
    ]
  },
  {
    label: 'Booking Management',
    icon: 'pi pi-calendar',
    route: '/booking'
  },
  {
    label: 'Plan Management',
    icon: 'pi pi-briefcase',
    route: '/plan'
  },
  {
    label: 'Feedback Management',
    icon: 'pi pi-comments',
    route: '/feedback'
  }
];

