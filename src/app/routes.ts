import { createBrowserRouter, redirect } from "react-router";
import { Login } from "./pages/login";
import { DashboardLayout } from "./components/dashboard-layout";
import { ExecutiveOverview } from "./pages/executive-overview";
import { TextRiskAnalysis } from "./pages/text-risk-analysis";
import { WebsiteIntelligence } from "./pages/website-intelligence";
import { AIContentDetection } from "./pages/ai-content-detection";
import { CredentialExposure } from "./pages/credential-exposure";
import { PromptInjectionDefense } from "./pages/prompt-injection-defense";
import { CookieManipulation } from "./pages/cookie-manipulation";
import { DeepfakeVoiceAnalysis } from "./pages/deepfake-voice-analysis";
import { AISandboxTesting } from "./pages/ai-sandbox-testing";
import { RiskReports } from "./pages/risk-reports";
import { Compliance } from "./pages/compliance";
import { Settings } from "./pages/settings";

export const router = createBrowserRouter([
  {
    path: "/",
    loader: () => redirect("/login"),
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children: [
      { index: true, Component: ExecutiveOverview },
      { path: "text-analysis", Component: TextRiskAnalysis },
      { path: "website-intelligence", Component: WebsiteIntelligence },
      { path: "ai-detection", Component: AIContentDetection },
      { path: "credential-exposure", Component: CredentialExposure },
      { path: "prompt-injection", Component: PromptInjectionDefense },
      { path: "cookie-scanner", Component: CookieManipulation },
      { path: "deepfake-analysis", Component: DeepfakeVoiceAnalysis },
      { path: "sandbox-testing", Component: AISandboxTesting },
      { path: "reports", Component: RiskReports },
      { path: "compliance", Component: Compliance },
      { path: "settings", Component: Settings },
    ],
  },
]);