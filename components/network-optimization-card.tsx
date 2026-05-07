"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Zap,
  Copy,
  Check,
  Server,
  Wifi,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// Best DNS servers for Egypt
const DNS_SERVERS = [
  {
    name: "Cloudflare",
    primary: "1.1.1.1",
    secondary: "1.0.0.1",
    description: "Fastest DNS, good privacy",
    recommended: true,
  },
  {
    name: "Google",
    primary: "8.8.8.8",
    secondary: "8.8.4.4",
    description: "Reliable and widely used",
    recommended: false,
  },
  {
    name: "Quad9",
    primary: "9.9.9.9",
    secondary: "149.112.112.112",
    description: "Security focused, blocks malware",
    recommended: false,
  },
  {
    name: "OpenDNS",
    primary: "208.67.222.222",
    secondary: "208.67.220.220",
    description: "Family filter options available",
    recommended: false,
  },
];

const WIFI_TIPS = [
  {
    title: "Channel Selection",
    tips: [
      "For 2.4GHz: Use channels 1, 6, or 11 only",
      "For 5GHz: Use channels 36-48 or 149-165",
      "Avoid overlapping channels to reduce interference",
    ],
  },
  {
    title: "Router Placement",
    tips: [
      "Place router in central location",
      "Keep away from walls and metal objects",
      "Elevate router off the floor",
      "Away from microwaves and cordless phones",
    ],
  },
  {
    title: "Security",
    tips: [
      "Use WPA3 or WPA2 encryption",
      "Create strong WiFi password (12+ chars)",
      "Disable WPS if not needed",
      "Update router firmware regularly",
    ],
  },
];

const CONNECTION_ISSUES = [
  {
    problem: "Slow speeds",
    solutions: [
      "Restart router and modem",
      "Check for firmware updates",
      "Reduce connected devices",
      "Switch to 5GHz if available",
    ],
  },
  {
    problem: "Frequent disconnections",
    solutions: [
      "Check cable connections",
      "Change WiFi channel",
      "Update network drivers",
      "Check for overheating",
    ],
  },
  {
    problem: "High latency",
    solutions: [
      "Use wired connection for gaming",
      "Close background applications",
      "Change DNS servers",
      "Prioritize traffic in router QoS",
    ],
  },
];

export function NetworkOptimizationCard() {
  const [copiedDNS, setCopiedDNS] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>("dns");

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedDNS(id);
    setTimeout(() => setCopiedDNS(null), 2000);
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <Zap className="h-4 w-4 text-primary" />
          Network Optimization
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* DNS Servers Section */}
        <div className="rounded-lg border border-border/50 overflow-hidden">
          <button
            onClick={() => toggleSection("dns")}
            className="w-full flex items-center justify-between p-3 bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-primary" />
              <span className="font-medium">DNS Servers</span>
            </div>
            {expandedSection === "dns" ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          
          {expandedSection === "dns" && (
            <div className="p-3 space-y-3">
              <p className="text-xs text-muted-foreground">
                Change your DNS for faster browsing and better security
              </p>
              {DNS_SERVERS.map((dns) => (
                <div
                  key={dns.name}
                  className={`rounded-lg border p-3 ${
                    dns.recommended
                      ? "border-primary/50 bg-primary/5"
                      : "border-border/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{dns.name}</span>
                      {dns.recommended && (
                        <Badge variant="secondary" className="text-xs">
                          Recommended
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {dns.description}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs h-8"
                      onClick={() =>
                        copyToClipboard(dns.primary, `${dns.name}-primary`)
                      }
                    >
                      {copiedDNS === `${dns.name}-primary` ? (
                        <Check className="h-3 w-3 mr-1" />
                      ) : (
                        <Copy className="h-3 w-3 mr-1" />
                      )}
                      {dns.primary}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs h-8"
                      onClick={() =>
                        copyToClipboard(dns.secondary, `${dns.name}-secondary`)
                      }
                    >
                      {copiedDNS === `${dns.name}-secondary` ? (
                        <Check className="h-3 w-3 mr-1" />
                      ) : (
                        <Copy className="h-3 w-3 mr-1" />
                      )}
                      {dns.secondary}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* WiFi Tips Section */}
        <div className="rounded-lg border border-border/50 overflow-hidden">
          <button
            onClick={() => toggleSection("wifi")}
            className="w-full flex items-center justify-between p-3 bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Wifi className="h-4 w-4 text-primary" />
              <span className="font-medium">WiFi Optimization</span>
            </div>
            {expandedSection === "wifi" ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          
          {expandedSection === "wifi" && (
            <div className="p-3 space-y-3">
              {WIFI_TIPS.map((section) => (
                <div key={section.title} className="space-y-2">
                  <h4 className="text-sm font-medium flex items-center gap-2">
                    <Shield className="h-3 w-3 text-primary" />
                    {section.title}
                  </h4>
                  <ul className="space-y-1 pl-5">
                    {section.tips.map((tip, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-muted-foreground list-disc"
                      >
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Troubleshooting Section */}
        <div className="rounded-lg border border-border/50 overflow-hidden">
          <button
            onClick={() => toggleSection("troubleshoot")}
            className="w-full flex items-center justify-between p-3 bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
              <span className="font-medium">Troubleshooting</span>
            </div>
            {expandedSection === "troubleshoot" ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          
          {expandedSection === "troubleshoot" && (
            <div className="p-3 space-y-3">
              {CONNECTION_ISSUES.map((issue) => (
                <div key={issue.problem} className="space-y-2">
                  <h4 className="text-sm font-medium text-yellow-500">
                    {issue.problem}
                  </h4>
                  <ul className="space-y-1 pl-5">
                    {issue.solutions.map((solution, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-muted-foreground list-disc"
                      >
                        {solution}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
