// 调试最近练习功能的脚本
const axios = require('axios');

const baseURL = 'http://localhost:8101/api';

async function testAPI() {
    try {
        console.log('测试添加最近练习记录...');
        
        // 测试添加记录
        const addResponse = await axios.post(`${baseURL}/userRecentPractice/add`, {
            questionId: 1
        }, {
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('添加记录响应:', addResponse.data);
        
        // 测试获取记录
        console.log('测试获取最近练习记录...');
        const getResponse = await axios.post(`${baseURL}/userRecentPractice/my/list/page/vo`, {
            current: 1,
            pageSize: 10
        }, {
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('获取记录响应:', getResponse.data);
        
    } catch (error) {
        console.error('API测试失败:', error.response?.data || error.message);
    }
}

testAPI();
