"use client";
import React, { useEffect, useState } from "react";
import { PageContainer } from "@ant-design/pro-components";
import { Card, Col, Row, Statistic, Progress, Tag, Space, Spin, Button } from "antd";
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  RobotOutlined,
  ApiOutlined,
  ThunderboltOutlined,
  CloudServerOutlined,
  DashboardOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import ReactECharts from "echarts-for-react";
import { motion } from "framer-motion";
import { getApiStatsUsingGet } from "@/src/api/apiStatsController";
import "./dashboard.css";

const ApiDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<API.ApiStatsVO>({});

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await getApiStatsUsingGet();
      if (res.code === 0 && res.data) {
        setStats(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    // 每30秒自动刷新
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  // 折线图配置 - 7天调用趋势
  const lineChartOption = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      borderColor: "#00d4ff",
      borderWidth: 1,
      textStyle: { color: "#fff" },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: stats.dailyStatsList?.map(item => item.date) || [],
      axisLine: { lineStyle: { color: "#00d4ff" } },
      axisLabel: { color: "#8892b0" },
    },
    yAxis: [
      {
        type: "value",
        name: "调用次数",
        axisLine: { lineStyle: { color: "#00d4ff" } },
        axisLabel: { color: "#8892b0" },
        splitLine: { lineStyle: { color: "rgba(0, 212, 255, 0.1)" } },
      },
      {
        type: "value",
        name: "Token消耗",
        axisLine: { lineStyle: { color: "#ff6b6b" } },
        axisLabel: { color: "#8892b0" },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name: "调用次数",
        type: "line",
        smooth: true,
        data: stats.dailyStatsList?.map(item => item.calls) || [],
        itemStyle: { color: "#00d4ff" },
        areaStyle: {
          color: {
            type: "linear",
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: "rgba(0, 212, 255, 0.3)" },
              { offset: 1, color: "rgba(0, 212, 255, 0)" },
            ],
          },
        },
      },
      {
        name: "Token消耗",
        type: "line",
        smooth: true,
        yAxisIndex: 1,
        data: stats.dailyStatsList?.map(item => item.tokens) || [],
        itemStyle: { color: "#ff6b6b" },
        areaStyle: {
          color: {
            type: "linear",
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: "rgba(255, 107, 107, 0.3)" },
              { offset: 1, color: "rgba(255, 107, 107, 0)" },
            ],
          },
        },
      },
    ],
  };

  // 饼图配置 - 模型使用占比
  const pieChartOption = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "item",
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      borderColor: "#00d4ff",
      borderWidth: 1,
      textStyle: { color: "#fff" },
    },
    legend: {
      orient: "vertical",
      right: "10%",
      top: "center",
      textStyle: { color: "#8892b0" },
    },
    series: [
      {
        name: "模型使用",
        type: "pie",
        radius: ["40%", "70%"],
        center: ["40%", "50%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#0a0e27",
          borderWidth: 2,
        },
        label: {
          show: false,
          position: "center",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: "bold",
            color: "#00d4ff",
          },
        },
        labelLine: { show: false },
        data: stats.modelUsageList?.map(item => ({
          value: item.usageCount,
          name: item.modelName,
          itemStyle: {
            color: {
              type: "linear",
              x: 0, y: 0, x2: 1, y2: 1,
              colorStops: [
                { offset: 0, color: "#00d4ff" },
                { offset: 1, color: "#0066ff" },
              ],
            },
          },
        })) || [],
      },
    ],
  };

  // 柱状图配置 - 配置排行
  const barChartOption = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "axis",
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      borderColor: "#00d4ff",
      borderWidth: 1,
      textStyle: { color: "#fff" },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: stats.configRankList?.map(item => item.configName) || [],
      axisLine: { lineStyle: { color: "#00d4ff" } },
      axisLabel: { 
        color: "#8892b0",
        rotate: 30,
      },
    },
    yAxis: {
      type: "value",
      axisLine: { lineStyle: { color: "#00d4ff" } },
      axisLabel: { color: "#8892b0" },
      splitLine: { lineStyle: { color: "rgba(0, 212, 255, 0.1)" } },
    },
    series: [
      {
        name: "调用次数",
        type: "bar",
        data: stats.configRankList?.map(item => item.totalUsage) || [],
        itemStyle: {
          color: {
            type: "linear",
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: "#00d4ff" },
              { offset: 1, color: "#0066ff" },
            ],
          },
          borderRadius: [10, 10, 0, 0],
        },
      },
    ],
  };

  return (
    <PageContainer
      title={
        <Space>
          <DashboardOutlined />
          <span>API 智能监控中心</span>
        </Space>
      }
      extra={[
        <Button
          key="refresh"
          icon={<ReloadOutlined spin={loading} />}
          onClick={fetchStats}
          type="primary"
          ghost
        >
          刷新数据
        </Button>,
      ]}
    >
      <Spin spinning={loading}>
        <div className="dashboard-container">
          {/* 统计卡片 */}
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} lg={6}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="stat-card gradient-card-1">
                  <Statistic
                    title={<span className="stat-title">总调用次数</span>}
                    value={stats.totalCalls || 0}
                    prefix={<ThunderboltOutlined />}
                    valueStyle={{ color: "#00d4ff", fontSize: 28 }}
                    suffix="次"
                  />
                  <div className="stat-footer">
                    <span className={(stats.callsChangeRate ?? 0) >= 0 ? "trend-up" : "trend-down"}>
                      {(stats.callsChangeRate ?? 0) >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                      {" "}{Math.abs(stats.callsChangeRate ?? 0)}%
                    </span>
                    <span className="trend-text">较昨日</span>
                  </div>
                </Card>
              </motion.div>
            </Col>

            <Col xs={24} sm={12} lg={6}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="stat-card gradient-card-2">
                  <Statistic
                    title={<span className="stat-title">Token 消耗</span>}
                    value={stats.totalTokens || 0}
                    prefix={<ApiOutlined />}
                    valueStyle={{ color: "#ff6b6b", fontSize: 28 }}
                    formatter={(value) => {
                      const num = Number(value);
                      if (num > 1000000) return `${(num / 1000000).toFixed(2)}M`;
                      if (num > 1000) return `${(num / 1000).toFixed(2)}K`;
                      return num;
                    }}
                  />
                  <div className="stat-footer">
                    <span className={(stats.tokensChangeRate ?? 0) >= 0 ? "trend-up" : "trend-down"}>
                      {(stats.tokensChangeRate ?? 0) >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                      {" "}{Math.abs(stats.tokensChangeRate ?? 0)}%
                    </span>
                    <span className="trend-text">较昨日</span>
                  </div>
                </Card>
              </motion.div>
            </Col>

            <Col xs={24} sm={12} lg={6}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="stat-card gradient-card-3">
                  <Statistic
                    title={<span className="stat-title">活跃配置</span>}
                    value={stats.activeConfigs || 0}
                    prefix={<CloudServerOutlined />}
                    valueStyle={{ color: "#52c41a", fontSize: 28 }}
                    suffix={`/ ${stats.totalConfigs || 0}`}
                  />
                  <Progress
                    percent={((stats.activeConfigs || 0) / (stats.totalConfigs || 1)) * 100}
                    strokeColor={{
                      "0%": "#52c41a",
                      "100%": "#73d13d",
                    }}
                    showInfo={false}
                  />
                </Card>
              </motion.div>
            </Col>

            <Col xs={24} sm={12} lg={6}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="stat-card gradient-card-4">
                  <Statistic
                    title={<span className="stat-title">成功率</span>}
                    value={stats.successRate || 0}
                    prefix={<RobotOutlined />}
                    valueStyle={{ color: "#faad14", fontSize: 28 }}
                    suffix="%"
                  />
                  <div className="stat-footer">
                    <Tag color="success">运行稳定</Tag>
                    <span className="response-time">响应: {stats.avgResponseTime}ms</span>
                  </div>
                </Card>
              </motion.div>
            </Col>
          </Row>

          {/* 图表区域 */}
          <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
            <Col xs={24} lg={16}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Card 
                  title={<span className="chart-title">调用趋势分析</span>}
                  className="chart-card"
                >
                  <ReactECharts option={lineChartOption} style={{ height: 350 }} />
                </Card>
              </motion.div>
            </Col>

            <Col xs={24} lg={8}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Card 
                  title={<span className="chart-title">模型使用分布</span>}
                  className="chart-card"
                >
                  <ReactECharts option={pieChartOption} style={{ height: 350 }} />
                </Card>
              </motion.div>
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
            <Col xs={24}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <Card 
                  title={<span className="chart-title">配置使用排行</span>}
                  className="chart-card"
                >
                  <ReactECharts option={barChartOption} style={{ height: 300 }} />
                </Card>
              </motion.div>
            </Col>
          </Row>
        </div>
      </Spin>
    </PageContainer>
  );
};

export default ApiDashboard;
