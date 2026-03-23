"use client";
import React, { useState, useEffect } from 'react';
import { Card, Tooltip, Spin, message } from 'antd';
import { CalendarOutlined } from '@ant-design/icons';
import { getUserDailyActivityUsingGet } from '@/src/api/userDailyActivityController';
import './index.css';

interface LearningCalendarProps {
  year?: number;
}

interface DailyActivity {
  date: string;
  count: number;
}

const LearningCalendar: React.FC<LearningCalendarProps> = ({ year = new Date().getFullYear() }) => {
  const [dailyActivities, setDailyActivities] = useState<DailyActivity[]>([]);
  const [loading, setLoading] = useState(false);
  const [maxCount, setMaxCount] = useState(0);

  // 获取每日活动数据
  const fetchDailyActivity = async () => {
    try {
      setLoading(true);
      const res = await getUserDailyActivityUsingGet({
        year: year
      });
      
      if (res.code === 0 && res.data) {
        setDailyActivities(res.data);
        // 计算最大活动数，用于颜色分级
        const max = Math.max(...res.data.map(item => item.count), 1);
        setMaxCount(max);
      } else {
        setDailyActivities([]);
        setMaxCount(0);
      }
    } catch (error) {
      console.error('获取每日活动数据失败:', error);
      message.error('获取学习日历数据失败');
      setDailyActivities([]);
      setMaxCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDailyActivity();
  }, [year]);

  // 生成日历数据
  const generateCalendarData = () => {
    const months = [];
    const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', 
                       '7月', '8月', '9月', '10月', '11月', '12月'];
    
    for (let month = 0; month < 12; month++) {
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const firstDay = new Date(year, month, 1).getDay(); // 0 = 周日
      const days = [];
      
      // 添加空白格子（月初前的空白）
      for (let i = 0; i < firstDay; i++) {
        days.push(null);
      }
      
      // 添加日期格子
      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const activity = dailyActivities.find(item => item.date === dateStr);
        days.push({
          day,
          date: dateStr,
          count: activity?.count || 0
        });
      }
      
      months.push({
        name: monthNames[month],
        days
      });
    }
    
    return months;
  };

  // 获取颜色强度
  const getColorIntensity = (count: number) => {
    if (count === 0) return 0;
    if (maxCount === 0) return 0;
    return Math.min(4, Math.ceil((count / maxCount) * 4));
  };

  // 获取颜色类名
  const getColorClass = (count: number) => {
    const intensity = getColorIntensity(count);
    return `activity-level-${intensity}`;
  };

  const calendarData = generateCalendarData();
  const totalDays = dailyActivities.filter(item => item.count > 0).length;
  const totalCount = dailyActivities.reduce((sum, item) => sum + item.count, 0);

  if (loading) {
    return (
      <Card className="learning-calendar-card">
        <div className="text-center py-8">
          <Spin size="large" />
        </div>
      </Card>
    );
  }

  return (
    <Card className="learning-calendar-card">
      <div className="calendar-header">
        <div className="calendar-title">
          <CalendarOutlined className="mr-2" />
          {year}年学习日历
        </div>
        <div className="calendar-stats">
          {year}年共刷题{totalCount}道，累计天数: {totalDays}天
        </div>
      </div>
      
      <div className="calendar-legend">
        <span className="legend-text">不活跃</span>
        <div className="legend-squares">
          {[0, 1, 2, 3, 4].map(level => (
            <div 
              key={level} 
              className={`legend-square activity-level-${level}`}
            />
          ))}
        </div>
        <span className="legend-text">活跃</span>
      </div>

      <div className="calendar-grid">
        {calendarData.map((month, monthIndex) => (
          <div key={monthIndex} className="month-column">
            <div className="month-days">
              {month.days.map((day, dayIndex) => (
                <Tooltip
                  key={dayIndex}
                  title={day ? `${day.date}: ${day.count}道题` : ''}
                  placement="top"
                >
                  <div 
                    className={`day-square ${day ? getColorClass(day.count) : 'empty'}`}
                  />
                </Tooltip>
              ))}
            </div>
            <div className="month-label">{month.name}</div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default LearningCalendar;
