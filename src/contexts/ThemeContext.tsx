"use client";
import React, { createContext, useContext, useEffect, useState } from 'react';
import { ConfigProvider, theme as antdTheme } from 'antd';
import { useSelector } from 'react-redux';
import { RootState } from '@/src/stores';

interface ThemeContextType {
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
});

export const useTheme = () => useContext(ThemeContext);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const themeMode = useSelector((state: RootState) => state.theme.mode);
  const isDark = themeMode === 'dark';

  // 设置HTML元素的data-theme属性
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  // 根据主题模式配置Ant Design主题
  const antdThemeConfig = {
    algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    token: {
      colorPrimary: isDark ? '#1890ff' : '#1890ff',
      colorBgBase: isDark ? '#141414' : '#ffffff',
      colorTextBase: isDark ? '#ffffff' : '#000000',
    },
    components: {
      Layout: {
        bodyBg: isDark ? '#141414' : '#ffffff',
        headerBg: isDark ? '#1f1f1f' : '#ffffff',
        siderBg: isDark ? '#1f1f1f' : '#ffffff',
      },
      Card: {
        colorBgContainer: isDark ? '#1f1f1f' : '#ffffff',
      },
      Menu: {
        colorBgContainer: isDark ? '#1f1f1f' : '#ffffff',
        colorItemBg: isDark ? '#1f1f1f' : '#ffffff',
        colorItemBgSelected: isDark ? '#1890ff' : '#e6f7ff',
        colorItemText: isDark ? '#ffffff' : '#000000',
        colorItemTextSelected: isDark ? '#1890ff' : '#1890ff',
      },
    },
  };

  return (
    <ThemeContext.Provider value={{ isDark }}>
      <ConfigProvider theme={antdThemeConfig}>
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
};
