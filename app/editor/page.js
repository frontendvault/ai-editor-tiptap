"use client";
import ChatWithAI from "./components/aichat/ChatWithAi";
import Editor from "./components/Editor";
import DashboardLayout from "./DashboardLayout";
import { ReactNode } from "react";

export default function Page() {
  return (
    <DashboardLayout>
      <Editor />
    </DashboardLayout>
  );
}