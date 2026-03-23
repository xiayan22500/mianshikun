import { NextRequest } from "next/server";

// 统一将前端 AI 助手请求转发到后端，由后端根据 api_config 当前启用项调用不同厂商模型
export async function POST(req: NextRequest) {
  try {
    const backendBaseUrl = process.env.BACKEND_BASE_URL;
    if (!backendBaseUrl) {
      return new Response(
        JSON.stringify({ code: 500, message: "Missing BACKEND_BASE_URL" }),
        { status: 500, headers: { "Content-Type": "application/json" } },
      );
    }

    const body = await req.json();
    const { messages } = body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ code: 400, message: "messages is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const apiRes = await fetch(`${backendBaseUrl.replace(/\/$/, "")}/api/api_config/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    });

    const json = await apiRes.json().catch(() => null);
    if (!apiRes.ok) {
      return new Response(
        JSON.stringify({ code: apiRes.status, message: json?.message || "Backend Error" }),
        { status: 500, headers: { "Content-Type": "application/json" } },
      );
    }

    // 后端返回 BaseResponse<String>
    const content = json?.data ?? "";

    return new Response(
      JSON.stringify({ code: 0, data: { content, raw: json } }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (e: any) {
    return new Response(
      JSON.stringify({ code: 500, message: e?.message || "Server Error" }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}

