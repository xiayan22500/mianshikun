import { MenuDataItem } from "@umijs/route-utils";
import { CrownOutlined, CommentOutlined, DatabaseOutlined } from "@ant-design/icons";
import ACCESS_ENUM from "@/src/access/accessEnum";

/**
 * 菜单列表
 */
const menus = [
  {
    path: "/",
    name: "主页",
  },
  {
    path: "/banks",
    name: "题库",
  },
  {
    path: "/questions",
    name: "题目",
  },
  {
    path: "/mock-interview",
    name: "模拟面试",
    icon: <CommentOutlined />,
    children: [
      {
        path: "/mock-interview",
        name: "按岗位面试",
      },
      {
        path: "/mock-interview/bank",
        name: "按题库面试",
        icon: <DatabaseOutlined />,
      },
      {
        path: "/mock-interview/my",
        name: "我的面试记录",
      },
    ],
  },
  {
    path: "/admin",
    name: "管理",
    access: ACCESS_ENUM.ADMIN,
    icon: <CrownOutlined />,
    children: [
      {
        path: "/admin/user",
        name: "用户管理",
        access: ACCESS_ENUM.ADMIN,
      },
      {
        path: "/admin/bank",
        name: "题库管理",
        access: ACCESS_ENUM.ADMIN,
      },
      {
        path: "/admin/question",
        name: "题目管理",
        access: ACCESS_ENUM.ADMIN,
      },
      {
        path: "/admin/comment",
        name: "评论管理",
        access: ACCESS_ENUM.ADMIN,
      },
      {
        path: "/admin/api-config",
        name: "API管理",
        access: ACCESS_ENUM.ADMIN,
      },
      {
        path: "/admin/vipCode",
        name: "VIP兑换码管理",
        access: ACCESS_ENUM.ADMIN,
      },
    ],
  },
] as MenuDataItem[];
// 导出
export default menus;
// 根据全部路径查找菜单
export const findAllMenuItemByPath = (path: string): MenuDataItem | null => {
  return findMenuItemByPath(menus, path);
};
// 根据路径查找菜单（递归）
export const findMenuItemByPath = (
  menus: MenuDataItem[],
  path: string,
): MenuDataItem | null => {
  for (const menu of menus) {
    if (menu.path === path) {
      return menu;
    }
    if (menu.children) {
      const matchedMenuItem = findMenuItemByPath(menu.children, path);
      if (matchedMenuItem) {
        return matchedMenuItem;
      }
    }
  }
  return null;
};
