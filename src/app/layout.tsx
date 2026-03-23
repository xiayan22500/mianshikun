"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import "./globals.css";
import BasicLayout from "@/src/layouts/BasicLayout";
import React, { useCallback, useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import store, { AppDispatch } from "@/src/stores";
import { getLoginUserUsingGet } from "@/src/api/userController";
import { setLoginUser } from "@/src/stores/loginUser";
import AccessLayout from "@/src/access/AccessLayout";
import { ThemeProvider } from "@/src/contexts/ThemeContext";

const InitLayout: React.FC<
  Readonly<{
    children: React.ReactNode;
  }>
> = ({ children }) => {
  const dispatch = useDispatch<AppDispatch>();
  // 初始化全局用户状态
  const doInitLoginUser = useCallback(async () => {
    // 获取用户信息
    const res = await getLoginUserUsingGet();
    if (res.data) {
      // 保存用户登录状态
      dispatch(setLoginUser(res.data));
    } else {
      // setTimeout(() => {
      //   const testUser = {
      //     userName: "测试登录",
      //     id: 1,
      //     userAvatar: "assets/logo.png",
      //     userRole: ACCESS_ENUM.ADMIN,
      //   };
      //   dispatch(setLoginUser(testUser));
      // }, 3000);
    }
  }, []);
  useEffect(() => {
    doInitLoginUser();
  }, []);
  return <>{children}</>;
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>
          <Provider store={store}>
            <ThemeProvider>
              <InitLayout>
                <BasicLayout>
                  <AccessLayout>{children}</AccessLayout>
                </BasicLayout>
              </InitLayout>
            </ThemeProvider>
          </Provider>
        </AntdRegistry>
      </body>
    </html>
  );
}
