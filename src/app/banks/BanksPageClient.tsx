"use client";
import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import CategoryBar from '@/src/components/CategoryBar';
import QuestionBankList from '@/src/components/QuestionBankList';

interface BanksPageClientProps {
  initialQuestionBankList: API.QuestionBankVO[];
}

// 题库分类映射
const questionBankCategories: Record<string, string[]> = {
  'hot': ['热门', '推荐', '精选'],
  'backend': ['后端', '服务端', 'Backend','java基础'],
  'frontend': ['前端', 'Frontend', 'Web前端','css'],
  'java': ['Java', 'java'],
  'cpp': ['C++', 'cpp', 'C++'],
  'python': ['Python', 'python'],
  'go': ['Go', 'golang', 'Go语言'],
  'php': ['PHP', 'php'],
  'csharp': ['C#', 'C#.NET', 'csharp', 'dotnet'],
  'recruitment': ['秋招', '校招', '应届', '26届'],
  'interview': ['面经', '面试', '真实面经'],
  'project': ['项目', '实战', '项目实战'],
  'testing': ['测试', 'Test', 'QA'],
  'ops': ['运维', 'DevOps', '运维开发'],
  'network': ['网络', '计算机网络', '网络协议'],
  'os': ['操作系统', 'OS', '系统'],
  'database': ['数据库', 'Database', 'DB'],
  'basics': ['基础', '计算机基础', '基础知识'],
  'bigdata': ['大数据', 'BigData'],
  'postgraduate': ['考研', '研究生', '考研真题'],
  'mobile': ['移动', '移动开发', 'Android', 'iOS'],
  'ai': ['AI', '人工智能', '机器学习', '深度学习'],
  'game': ['游戏', '游戏开发', 'Game'],
  'algorithm': ['算法', 'Algorithm', '数据结构'],
  'react': ['React', 'react', 'React.js', 'React开发'],
  'vue': ['Vue', 'vue', 'Vue.js', 'Vue开发'],
  'spring': ['Spring', 'spring', 'Spring Boot', 'Spring框架','微服务'],
  'other': ['其他', '杂项'],
  'all': [], // 全部不进行筛选
};

const BanksPageClient: React.FC<BanksPageClientProps> = ({ initialQuestionBankList }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const router = useRouter();

  // 根据选择的分类筛选题库
  const filteredQuestionBankList = useMemo(() => {
    if (selectedCategory === 'all') {
      return initialQuestionBankList;
    }

    // 如果是"其他"分类，返回没有匹配到任何分类的题库
    if (selectedCategory === 'other') {
      return initialQuestionBankList.filter(bank => {
        // 检查是否匹配任何其他分类
        const matchesAnyCategory = Object.entries(questionBankCategories)
          .filter(([key]) => key !== 'other' && key !== 'all')
          .some(([_, keywords]) => {
            if (keywords.length === 0) return false;
            
            const titleMatch = keywords.some(keyword => 
              bank.title?.toLowerCase().includes(keyword.toLowerCase())
            );
            
            const descriptionMatch = keywords.some(keyword => 
              bank.description?.toLowerCase().includes(keyword.toLowerCase())
            );
            
            return titleMatch || descriptionMatch;
          });
        
        // 如果没有匹配任何分类，则属于"其他"分类
        return !matchesAnyCategory;
      });
    }

    const categoryKeywords = questionBankCategories[selectedCategory] || [];
    if (categoryKeywords.length === 0) {
      return initialQuestionBankList;
    }

    return initialQuestionBankList.filter(bank => {
      // 检查标题是否包含分类关键词
      const titleMatch = categoryKeywords.some(keyword => 
        bank.title?.toLowerCase().includes(keyword.toLowerCase())
      );
      
      // 检查描述是否包含分类关键词
      const descriptionMatch = categoryKeywords.some(keyword => 
        bank.description?.toLowerCase().includes(keyword.toLowerCase())
      );
      
      return titleMatch || descriptionMatch;
    });
  }, [initialQuestionBankList, selectedCategory]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  // 开刷按钮 - 直接跳转到指定题目
  const handleStartPractice = () => {
    console.log('开刷按钮被点击，跳转到指定题目...');
    // 直接跳转到指定的题目
    router.push('/question/1971615918031753612');
  };

  return (
    <>
      <CategoryBar 
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        onStartPractice={handleStartPractice}
      />
      <QuestionBankList 
        questionBankList={filteredQuestionBankList}
        showCount={true}
        currentCategory={selectedCategory}
      />
    </>
  );
};

export default BanksPageClient;
