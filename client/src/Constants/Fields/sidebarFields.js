import DashboardIcon from '@mui/icons-material/Dashboard';
import FileCopyIcon from '@mui/icons-material/FileCopy';
import PaidIcon from '@mui/icons-material/Paid';
import InventoryIcon from '@mui/icons-material/Inventory';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import BadgeIcon from '@mui/icons-material/Badge';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';

export const sidebarFields = [
  {
    label:'Dashboard',
    path:'/',
    Icon: DashboardIcon,
  },
  {
    label:'Invoice',
    path:'/invoice',
    Icon: FileCopyIcon,
    submenu: [
      {
        label:'Generate',
        path:'/generate',
      },
      {
        label:'Generate Bulk',
        path:'/generateBulk',
      },
      {
        label:'Cancel',
        path:'/cancel',
      },
      {
        label:'Extend Validity',
        path:'/extend',
      },
      {
        label:'Print',
        path:'/print',
      },
    ]
  },
  {
    label:'Customers',
    path:'/customers',
    Icon: PersonAddAlt1Icon,
  },
  {
    label:'GST Return',
    path:'/return',
    Icon: PaidIcon,
  },
  {
    label:'Products',
    path:'/Products',
    Icon: InventoryIcon,
  },
  {
    label:'Accounting',
    path:'/accounting',
    Icon: AccountBalanceWalletIcon,
  },
  {
    label:'Employees',
    path:'/employees',
    Icon: BadgeIcon,
  },
  {
    label:'Profile',
    path:'/profile',
    Icon: PersonIcon,
  },
  {
    label:'Settings',
    path:'/settings',
    Icon: SettingsIcon,
  },
  {
    label:'Logout',
    path:'/logout',
    Icon: LogoutIcon,
  },
]