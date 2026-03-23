"use client";
import { Button, Tooltip } from 'antd';
import { SunOutlined, MoonOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/src/stores';
import { toggleTheme } from '@/src/stores/theme';
import { useEffect } from 'react';
import './index.css';

/**
 * 主题切换按钮组件
 */
const ThemeToggle: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const themeMode = useSelector((state: RootState) => state.theme.mode);
  const isDark = themeMode === 'dark';

  // 从localStorage加载主题设置
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      dispatch({ type: 'theme/setThemeMode', payload: savedTheme });
    }
  }, [dispatch]);

  // 保存主题设置到localStorage
  useEffect(() => {
    localStorage.setItem('theme', themeMode);
  }, [themeMode]);

  const handleToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <Tooltip title={isDark ? '切换到浅色模式' : '切换到深色模式'}>
      <Button
        type="text"
        icon={isDark ? <SunOutlined /> : <MoonOutlined />}
        onClick={handleToggle}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 32,
          height: 32,
          borderRadius: 6,
          transition: 'all 0.3s ease',
        }}
        className="theme-toggle-button"
      />
    </Tooltip>
  );
};

export default ThemeToggle;
