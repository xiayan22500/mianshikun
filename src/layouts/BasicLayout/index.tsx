"use client";
import { LogoutOutlined, SearchOutlined, UserOutlined, RocketOutlined } from "@ant-design/icons";
import { ProLayout } from "@ant-design/pro-components";
import { Dropdown, Input, message, theme } from "antd";
import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import GlobalFooter from "@/src/components/GlobalFooter";
import FloatingSidebar from "@/src/components/FloatingSidebar";
import "./index.css";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/src/stores/index";
import { userLogoutUsingPost } from "@/src/api/userController";
import { setLoginUser } from "@/src/stores/loginUser";
import { DEFAULT_USER } from "@/src/constants/user";
import getAccessibleMenus from "@/src/access/menuAccess";
import menus from "@/config/menu";
import SearchInput from "@/src/layouts/BasicLayout/components/SearchInput";
import ThemeToggle from "@/src/components/ThemeToggle";

interface Props {
  children: React.ReactNode;
}

/**
 * 全局通用布局
 * @param children
 * @constructor
 */
export default function BasicLayout({ children }: Props) {
  const pathname = usePathname();
  const [isHeaderSolid, setIsHeaderSolid] = useState(false);
  // 当前登录用户
  const loginUser = useSelector((state: RootState) => state.loginUser);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  useEffect(() => {
    const el = document.getElementById("basicLayout");
    if (!el) return;

    const onScroll = () => {
      setIsHeaderSolid(el.scrollTop > 50);
    };

    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  const headerClassName = useMemo(() => {
    return ["mk-header", isHeaderSolid ? "mk-header--solid" : ""].join(" ");
  }, [isHeaderSolid]);
  /**
   * 用户注销
   */
  const userLogout = async () => {
    try {
      await userLogoutUsingPost();
      message.success("已退出登录");
      dispatch(setLoginUser(DEFAULT_USER));
      router.push("/user/login");
    } catch (e: any) {
      message.error("操作失败，" + e?.message);
    }
  };
  return (
    <div
      id="basicLayout"
      style={{
        height: "100vh",
        overflow: "auto",
      }}
      suppressHydrationWarning
    >
      <ProLayout
        headerProps={{
          className: headerClassName,
        }}
        title="面试坤刷题平台"
        layout="top"
        logo={
          <Image
            src={"/assets/logo.png"}
            alt={"面试坤刷题平台"}
            height={32}
            width={32}
          />
        }
        location={{
          pathname,
        }}
        avatarProps={{
          src: loginUser.userAvatar || "/assets/logo.png",
          size: "small",
          title: loginUser.userName || "坤坤",
          render: (props, dom) => {
            if (!loginUser.id) {
              return (
                <div
                  onClick={() => {
                    router.push("/user/login");
                  }}
                >
                  {dom}
                </div>
              );
            }
            return (
              <Dropdown
                menu={{
                  items: [
                    {
                      key: "userCenter",
                      icon: <UserOutlined />,
                      label: "个人中心",
                    },
                    {
                      type: "divider",
                    },
                    {
                      key: "logout",
                      icon: <LogoutOutlined />,
                      label: "退出登录",
                    },
                  ],
                  onClick: async (event: { key: React.Key }) => {
                    const { key } = event;
                    if (key === "logout") {
                      userLogout();
                    } else if (key === "userCenter") {
                      router.push("/user/center");
                    }
                  },
                }}
              >
                {dom}
              </Dropdown>
            );
          },
        }}
        actionsRender={(props) => {
          if (props.isMobile) return [];
          const isVip = loginUser.userRole === "vip";
          
          const vipEntry = (
            <div
              key="vip-entry"
              onClick={() => router.push("/vip")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "0 8px",
                cursor: "pointer",
              }}
              title={isVip ? "会员中心" : "去开通会员"}
            >
              <img src="/assets/vip.png" alt="VIP" width={22} height={22} style={{ display: "block" }} />
              <span style={{ color: "#666" }}>{isVip ? "会员" : "去开通会员"}</span>
            </div>
          );
          return [
            vipEntry,
            <SearchInput key="search" />,
            <ThemeToggle key="theme" />,
            <a
              key="GiteeLink"
              href="https://gitee.com/chen22500/mianshikun"
              target="_blank"
              rel="noreferrer"
              aria-label="Gitee 仓库"
              style={{ display: "inline-flex", alignItems: "center" }}
            >
              <img
                src="https://gitee.com/favicon.ico"
                alt="Gitee"
                width={20}
                height={20}
                style={{ display: "block" }}
              />
            </a>,
          ];
        }}
        headerTitleRender={(logo, title, _) => {
          return (
            <a>
              {logo}
              {title}
            </a>
          );
        }}
        menuDataRender={() => {
          return getAccessibleMenus(loginUser, menus);
        }}
        footerRender={(props) => {
          return <GlobalFooter />;
        }}
        onMenuHeaderClick={(e) => console.log(e)}
        menuItemRender={(item, dom) => (
          <Link href={item.path || "/"} target={item.target}>
            {dom}
          </Link>
        )}
      >
        {children}
      </ProLayout>
      <FloatingSidebar />
    </div>
  );
}
