"use client";
import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Avatar, 
  Button, 
  Tag, 
  Space,
  message,
  Modal,
  Form,
  Input,
  Upload,
  Row,
  Col,
  Badge,
  Tabs,
  List,
  Statistic
} from 'antd';
import { 
  UserOutlined, 
  EditOutlined, 
  TrophyOutlined, 
  CameraOutlined,
  BookOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined
} from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/src/stores';
import { setLoginUser } from '@/src/stores/loginUser';
import { getMyUserUsingGet, updateMyUserUsingPost } from '@/src/api/userController';
import { listQuestionVoByPageUsingPost, getMyFavoritesUsingGet } from '@/src/api/questionController';
import { getUserStudyStatsUsingGet } from '@/src/api/userStudyStatsController';
import RecentPracticeList from '@/src/components/RecentPracticeList';
import LearningCalendar from '@/src/components/LearningCalendar';
import QuestionRecommendationList from '@/src/components/QuestionRecommendationList';
import PictureUploader from '@/src/components/PictureUploader';
import UserProfileRadar from '@/src/components/UserProfileRadar';
import { uploadFileUsingPost } from '@/src/api/fileController';
import './index.css';

const { TabPane } = Tabs;

interface UserCenterProps {}

const UserCenter: React.FC<UserCenterProps> = () => {
  const loginUser = useSelector((state: RootState) => state.loginUser);
  const dispatch = useDispatch<AppDispatch>();
  const [userInfo, setUserInfo] = useState<API.UserVO | null>(null);
  const [loading, setLoading] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editForm] = Form.useForm();
  
  // 收藏题目相关状态
  const [favoriteQuestions, setFavoriteQuestions] = useState<API.QuestionFavoriteVO[]>([]);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [favoritePagination, setFavoritePagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });
  const [userStats, setUserStats] = useState({
    totalQuestions: 0,
    masteredQuestions: 0,
    laterQuestions: 0,
    notMasteredQuestions: 0,
    recentQuestions: [] as API.QuestionVO[]
  });

  // 获取用户详细信息
  const fetchUserInfo = async () => {
    if (!loginUser.id) return;
    
    setLoading(true);
    try {
      const res = await getMyUserUsingGet();
      console.log('用户信息API响应:', res);
      if (res.data?.data) {
        console.log('用户详细信息:', res.data.data);
        setUserInfo(res.data.data);
      } else {
        console.log('API响应数据结构:', res.data);
        // 尝试直接使用 res.data
        if (res.data && typeof res.data === 'object' && 'id' in res.data) {
          setUserInfo(res.data as API.UserVO);
        }
      }
    } catch (e: any) {
      console.error('获取用户信息失败:', e);
      message.error('获取用户信息失败：' + e.message);
    } finally {
      setLoading(false);
    }
  };

  // 获取用户统计数据
  const fetchUserStats = async () => {
    if (!loginUser.id) return;

    try {
      // 获取学习统计数据
      const statsRes = await getUserStudyStatsUsingGet();
      if (statsRes.code === 0 && statsRes.data) {
        setUserStats(prev => ({
          ...prev,
          totalQuestions: statsRes.data?.totalQuestions || 0,
          masteredQuestions: statsRes.data?.masteredQuestions || 0,
          laterQuestions: statsRes.data?.laterQuestions || 0,
          notMasteredQuestions: statsRes.data?.notMasteredQuestions || 0
        }));
      }

      // 获取最近题目（用于最近练习展示）
      const questionsRes = await listQuestionVoByPageUsingPost({
        pageSize: 10,
        sortField: 'createTime',
        sortOrder: 'descend'
      });

      if (questionsRes.data?.data?.records) {
        const questions = questionsRes.data.data.records;
        setUserStats(prev => ({
          ...prev,
          recentQuestions: questions
        }));
      }
    } catch (e: any) {
      console.error('获取用户统计失败：', e);
    }
  };

  // 获取收藏题目
  const fetchFavoriteQuestions = async (current = 1, pageSize = 10) => {
    setFavoriteLoading(true);
    try {
      const res = await getMyFavoritesUsingGet({ 
        current, 
        pageSize 
      });
      if (res.code === 0 && res.data) {
        setFavoriteQuestions(res.data.records || []);
        setFavoritePagination({
          current: res.data.current || 1,
          pageSize: res.data.size || 10,
          total: res.data.total || 0
        });
      } else {
        message.error('获取收藏题目失败');
      }
    } catch (error: any) {
      console.error('获取收藏题目失败:', error);
      message.error('获取收藏题目失败: ' + (error.message || '网络错误'));
    } finally {
      setFavoriteLoading(false);
    }
  };

  useEffect(() => {
    console.log('当前登录用户信息:', loginUser);
    fetchUserInfo();
    fetchUserStats();
    fetchFavoriteQuestions();
  }, [loginUser.id]);

  // 编辑用户信息
  const handleEditUser = () => {
    if (userInfo) {
      editForm.setFieldsValue({
        userName: userInfo.userName,
        userProfile: userInfo.userProfile,
        userAvatar: userInfo.userAvatar,
        github: userInfo.github || '',
        gitee: userInfo.gitee || ''
      });
      setEditModalVisible(true);
    }
  };

  // 保存用户信息
  const handleSaveUser = async (values: any) => {
    try {
      const requestData = {
        userName: values.userName,
        userProfile: values.userProfile,
        userAvatar: values.userAvatar,
        github: values.github,
        gitee: values.gitee
      };
      
      console.log('发送的请求数据:', requestData);
      
      const res = await updateMyUserUsingPost(requestData);
      
      console.log('API响应:', res);
      
      if (res.data) {
        message.success('更新成功');
        setEditModalVisible(false);
        // 更新本地状态
        dispatch(setLoginUser({ ...loginUser, ...res.data }));
        fetchUserInfo();
      }
    } catch (e: any) {
      console.error('更新失败:', e);
      message.error('更新失败：' + e.message);
    }
  };

  // 获取用户角色标签
  const getRoleLabel = (userRole: string | undefined) => {
    switch (userRole) {
      case 'admin':
        return '管理员';
      case 'vip':
        return 'VIP用户';
      case 'user':
        return '普通用户';
      case 'notLogin':
        return '未登录';
      default:
        return '普通用户';
    }
  };

  // 获取用户角色颜色
  const getRoleColor = (userRole: string | undefined) => {
    switch (userRole) {
      case 'admin':
        return 'red';
      case 'vip':
        return 'gold';
      case 'user':
        return 'blue';
      case 'notLogin':
        return 'default';
      default:
        return 'blue';
    }
  };

  // 格式化时间显示
  const formatTime = (timeString: string | undefined) => {
    if (!timeString) return '未知';
    try {
      const date = new Date(timeString);
      if (isNaN(date.getTime())) return '未知';
      return date.toLocaleDateString();
    } catch (e) {
      console.error('时间格式化错误:', e);
      return '未知';
    }
  };

  // 格式化完整时间显示
  const formatFullTime = (timeString: string | undefined) => {
    if (!timeString) return '未知';
    try {
      const date = new Date(timeString);
      if (isNaN(date.getTime())) return '未知';
      return date.toLocaleString();
    } catch (e) {
      console.error('时间格式化错误:', e);
      return '未知';
    }
  };


  // 更换头像
  const handleAvatarUpload = async (file: File) => {
    const hide = message.loading('正在上传头像...');
    try {
      const res = await uploadFileUsingPost({ biz: 'user_avatar' }, {}, file);
      if (res.code === 0 && res.data) {
        // 上传成功，更新用户信息
        const updateRes = await updateMyUserUsingPost({
          userAvatar: res.data
        });
        if (updateRes.code === 0) {
          message.success('头像更新成功');
          // 更新本地状态
          dispatch(setLoginUser({ ...loginUser, userAvatar: res.data }));
          fetchUserInfo();
        } else {
          message.error('更新头像失败: ' + updateRes.message);
        }
      } else {
        message.error('上传图片失败: ' + res.message);
      }
    } catch (e: any) {
      message.error('上传失败: ' + e.message);
    } finally {
      hide();
    }
    return false; // 阻止默认上传行为
  };


  return (
    <div className="user-center-container">
      <div className="user-center-header">
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={16}>
            <Card className="user-info-card">
          <div className="user-info-content">
            <div className="user-avatar-section">
              <Badge 
                count={loginUser.userRole === 'vip' ? 'VIP' : 0}
                style={{ backgroundColor: '#f50' }}
              >
                <Avatar 
                  size={80} 
                  src={userInfo?.userAvatar || loginUser.userAvatar} 
                  icon={<UserOutlined />}
                />
              </Badge>
              <Upload
                showUploadList={false}
                beforeUpload={handleAvatarUpload}
              >
                <Button 
                  type="link" 
                  icon={<CameraOutlined />}
                  className="avatar-edit-btn"
                >
                  更换头像
                </Button>
              </Upload>
            </div>
            <div className="user-details">
              <h2 className="user-name">
                {userInfo?.userName || loginUser.userName || '未设置'}
                {loginUser.userRole === 'vip' && (
                  <Tag color="gold" className="vip-tag">VIP</Tag>
                )}
                {loginUser.userRole === 'admin' && (
                  <Tag color="red" className="admin-tag">管理员</Tag>
                )}
              </h2>
              <p className="user-profile">
                {userInfo?.userProfile || '这个人很懒，什么都没有留下...'}
              </p>
              <div className="user-meta">
                <div className="meta-item">
                  <span className="meta-label">用户ID:</span>
                  <span className="meta-value">{loginUser.id}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">用户角色:</span>
                  <Tag color={getRoleColor(loginUser.userRole)} className="role-tag">
                    {getRoleLabel(loginUser.userRole)}
                  </Tag>
                </div>
                <div className="meta-item">
                  <span className="meta-label">注册时间:</span>
                  <span className="meta-value">
                    {formatTime(userInfo?.createTime || loginUser.createTime)}
                  </span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">最后登录:</span>
                  <span className="meta-value">
                    {formatTime(loginUser.updateTime)}
                  </span>
                </div>
                {loginUser.userRole === 'vip' && userInfo?.vipExpireTime && (
                  <div className="meta-item">
                    <span className="meta-label">VIP到期:</span>
                    <span className="meta-value vip-expire">
                      {new Date(userInfo.vipExpireTime).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
              <div className="user-actions">
                <Button 
                  type="primary" 
                  icon={<EditOutlined />}
                  onClick={handleEditUser}
                  className="edit-profile-btn"
                >
                  编辑资料
                </Button>
                {loginUser.userRole !== 'vip' && loginUser.userRole !== 'admin' && (
                  <Button 
                    type="default" 
                    icon={<TrophyOutlined />}
                    onClick={() => window.open('/vip', '_blank')}
                    className="vip-upgrade-btn"
                  >
                    开通VIP
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Card>
          </Col>
          <Col xs={24} lg={8}>
            <UserProfileRadar />
          </Col>
        </Row>
      </div>

      <div className="user-center-content">
        <Tabs defaultActiveKey="stats" className="user-tabs">
          <TabPane tab="学习统计" key="stats">
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} md={6}>
                <Card>
                  <Statistic
                    title="总题目数"
                    value={userStats.totalQuestions}
                    prefix={<BookOutlined />}
                    valueStyle={{ color: '#1890ff' }}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Card>
                  <Statistic
                    title="已掌握"
                    value={userStats.masteredQuestions}
                    prefix={<CheckCircleOutlined />}
                    valueStyle={{ color: '#52c41a' }}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Card>
                  <Statistic
                    title="稍后练习"
                    value={userStats.laterQuestions}
                    prefix={<ClockCircleOutlined />}
                    valueStyle={{ color: '#faad14' }}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <Card>
                  <Statistic
                    title="未掌握"
                    value={userStats.notMasteredQuestions}
                    prefix={<CloseCircleOutlined />}
                    valueStyle={{ color: '#ff4d4f' }}
                  />
                </Card>
              </Col>
            </Row>
            
            {/* 学习日历 */}
            <div style={{ marginTop: '24px' }}>
              <LearningCalendar year={new Date().getFullYear()} />
            </div>
          </TabPane>

          <TabPane tab="最近练习" key="recent">
            <RecentPracticeList limit={20} showTitle={false} />
          </TabPane>

          <TabPane tab="智能推荐" key="recommendations">
            <QuestionRecommendationList limit={15} showTitle={false} showRefresh={true} />
          </TabPane>

          <TabPane tab="我的收藏" key="favorites">
            <Card title="收藏的题目">
              <List
                dataSource={favoriteQuestions}
                loading={favoriteLoading}
                pagination={{
                  current: favoritePagination.current,
                  pageSize: favoritePagination.pageSize,
                  total: favoritePagination.total,
                  onChange: (page, pageSize) => {
                    fetchFavoriteQuestions(page, pageSize);
                  },
                  showSizeChanger: true,
                  showQuickJumper: true,
                  showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`,
                }}
                renderItem={(favorite) => (
                  <List.Item
                    key={favorite.id}
                    actions={[
                      <Button 
                        key="view"
                        type="link" 
                        href={`/question/${favorite.questionId}`}
                        target="_blank"
                      >
                        查看题目
                      </Button>
                    ]}
                  >
                    <List.Item.Meta
                      title={
                        <Space>
                          <span>{favorite.question?.title}</span>
                          {favorite.question?.difficulty && (
                            <Tag 
                              color={favorite.question.difficulty === 'easy' ? 'green' : 
                                     favorite.question.difficulty === 'medium' ? 'orange' : 'red'}
                            >
                              {favorite.question.difficulty === 'easy' ? '简单' : 
                               favorite.question.difficulty === 'medium' ? '中等' : '困难'}
                            </Tag>
                          )}
                        </Space>
                      }
                      description={
                        <Space>
                          <span>收藏时间: {formatTime(favorite.createTime)}</span>
                          {favorite.question?.viewCount !== undefined && (
                            <span>👁️ {favorite.question.viewCount} 次浏览</span>
                          )}
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            </Card>
          </TabPane>

        </Tabs>
      </div>

      {/* 编辑用户信息模态框 */}
      <Modal
        title="修改资料"
        open={editModalVisible}
        onCancel={() => setEditModalVisible(false)}
        onOk={() => editForm.submit()}
        okText="确定"
        cancelText="取消"
        width={600}
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleSaveUser}
        >
          <Form.Item label="头像" name="userAvatar">
            <PictureUploader biz="user_avatar" />
          </Form.Item>
          
          <Form.Item
            name="userName"
            label="昵称"
            rules={[{ required: true, message: '请输入昵称' }]}
          >
            <Input placeholder="请输入昵称" />
          </Form.Item>
          
          <Form.Item
            name="userProfile"
            label="个人简介"
          >
            <Input.TextArea 
              placeholder="请输入你的个人简介" 
              rows={4}
              maxLength={200}
              showCount
            />
          </Form.Item>
          
          
          <Form.Item
            name="github"
            label="GitHub"
          >
            <Input 
              addonBefore="http://"
              placeholder="请输入你的Github 主页"
            />
          </Form.Item>
          
          <Form.Item
            name="gitee"
            label="Gitee"
          >
            <Input 
              addonBefore="http://"
              placeholder="请输入你的Gitee 主页"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserCenter;
