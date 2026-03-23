"use client";
import { Button, Space } from 'antd';
import { FireOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { useState } from 'react';
import './index.css';

interface CategoryBarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onStartPractice?: () => void;
}

const categories = [
  { key: 'hot', label: '热门', icon: <FireOutlined />, isHot: true },
  { key: 'backend', label: '后端' },
  { key: 'frontend', label: '前端' },
  { key: 'java', label: 'Java' },
  { key: 'cpp', label: 'C++' },
  { key: 'python', label: 'Python' },
  { key: 'go', label: 'Go' },
  { key: 'php', label: 'PHP' },
  { key: 'csharp', label: 'C#.NET' },
  { key: 'recruitment', label: '26届秋招热题' },
  { key: 'interview', label: '真实面经' },
  { key: 'project', label: '项目' },
  { key: 'testing', label: '测试' },
  { key: 'ops', label: '运维' },
  { key: 'network', label: '计算机网络' },
  { key: 'os', label: '操作系统' },
  { key: 'database', label: '数据库' },
  { key: 'basics', label: '计算机基础' },
  { key: 'bigdata', label: '大数据' },
  { key: 'postgraduate', label: '考研' },
  { key: 'mobile', label: '移动开发' },
  { key: 'ai', label: '人工智能' },
  { key: 'game', label: '游戏开发' },
  { key: 'algorithm', label: '算法' },
  { key: 'react', label: 'React' },
  { key: 'vue', label: 'Vue' },
  { key: 'spring', label: 'Spring' },
  { key: 'other', label: '其他' },
  { key: 'all', label: '全部' },
];

const CategoryBar: React.FC<CategoryBarProps> = ({ selectedCategory, onCategoryChange, onStartPractice }) => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <div className="category-bar">
      <div className="category-header">
        <h2 className="category-title">面试题库</h2>
        <div className="category-actions">
          <Button 
            type="text" 
            icon={<PlayCircleOutlined />}
            className="action-button start-button"
            onClick={() => {
              console.log('开刷按钮被点击');
              onStartPractice?.();
            }}
          >
            开刷
          </Button>
          <Button 
            type="text" 
            icon={<FireOutlined />}
            className="action-button hot-button"
          >
            HOT
          </Button>
        </div>
      </div>
      
      <div className="category-container">
        <div className="category-grid">
          {categories.map((category) => (
            <Button
              key={category.key}
              type="default"
              className={`category-tag ${category.isHot ? 'hot-tag' : ''} ${
                selectedCategory === category.key ? 'selected' : ''
              }`}
              onClick={() => onCategoryChange(category.key)}
              onMouseEnter={() => setHoveredCategory(category.key)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {category.icon && <span className="category-icon">{category.icon}</span>}
              {category.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryBar;
