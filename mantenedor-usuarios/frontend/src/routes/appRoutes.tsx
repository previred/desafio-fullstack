import DashboardPageLayout from "../pages/dashboard/DashboardPageLayout";
import HomePage from "../pages/home/HomePage";
import { RouteType } from "./config";
import AboutPage from "../pages/about/AboutPage";
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import FormatListBulletedOutlinedIcon from '@mui/icons-material/FormatListBulletedOutlined';
import DocumentationPage from "../pages/documentation/DocumentationPage";
import UsuariosPage from "../pages/dashboard/UsuariosPage";
import DatabasePage from "../pages/database/DatabasePage";

const appRoutes: RouteType[] = [
  {
    index: true,
    element: <HomePage />,
    state: "home"
  },
  {
    path: "/dashboard",
    element: <DashboardPageLayout />,
    state: "dashboard",
    sidebarProps: {
      displayText: "Dashboard",
      icon: <DashboardOutlinedIcon />
    },
    child: [
      {
        path: "/dashboard/usuarios",
        element: <UsuariosPage />,
        state: "dashboard.usuarios",
        sidebarProps: {
          displayText: "Mantenedor de Usuarios"
        }
      }
    ]
  },
  {
    path: "/documentation",
    element: <DocumentationPage />,
    state: "documentation",
    sidebarProps: {
      displayText: "Documentacion OpenAPI",
      icon: <ArticleOutlinedIcon />
    }
  },
  {
    path: "/database",
    element: <DatabasePage />,
    state: "database",
    sidebarProps: {
      displayText: "Database H2",
      icon: <StorageOutlinedIcon />
    }
  },{
    path: "/about",
    element: <AboutPage />,
    state: "about",
    sidebarProps: {
      displayText: "Acerca de Mí",
      icon: <FormatListBulletedOutlinedIcon />
    }
  }
];

export default appRoutes;