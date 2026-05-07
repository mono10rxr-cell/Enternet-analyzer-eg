"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Router, 
  Wifi, 
  User, 
  Key,
  Copy,
  Check,
  Eye,
  EyeOff,
  RefreshCw,
  X,
  ExternalLink,
  AlertTriangle
} from "lucide-react";
import { UserProfile, ISP_LIST } from "@/lib/types";

interface RouterPanelProps {
  profile: UserProfile;
}

export function RouterPanel({ profile }: RouterPanelProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState<"username" | "password" | null>(null);
  const [showIframe, setShowIframe] = useState(false);
  const [iframeLoading, setIframeLoading] = useState(false);
  const [iframeError, setIframeError] = useState(false);

  const isp = ISP_LIST.find((i) => i.value === profile.isp);
  const routerUrl = `http://${profile.routerIp}`;

  const copyToClipboard = async (text: string, type: "username" | "password") => {
    await navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const openRouterPanel = () => {
    setShowIframe(true);
    setIframeLoading(true);
    setIframeError(false);
  };

  const closeRouterPanel = () => {
    setShowIframe(false);
    setIframeLoading(false);
    setIframeError(false);
  };

  const handleIframeLoad = () => {
    setIframeLoading(false);
  };

  const handleIframeError = () => {
    setIframeLoading(false);
    setIframeError(true);
  };

  const openInNewTab = () => {
    window.open(routerUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-base font-semibold">
            <Router className="h-4 w-4 text-primary" />
            Router Access
          </div>
          {showIframe && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={closeRouterPanel}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!showIframe ? (
          <>
            {/* ISP Badge */}
            <div className="flex items-center gap-2">
              <div
                className="h-4 w-4 rounded-full"
                style={{ backgroundColor: isp?.color || "#666" }}
              />
              <span className="text-sm font-medium text-foreground">{isp?.label}</span>
            </div>

            {/* Router IP */}
            <div className="rounded-lg border border-border/50 bg-secondary/30 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Router IP</p>
                  <p className="font-mono text-lg font-semibold text-foreground">
                    {profile.routerIp}
                  </p>
                </div>
                <Button
                  variant="default"
                  size="sm"
                  onClick={openRouterPanel}
                  className="gap-2"
                >
                  <Router className="h-4 w-4" />
                  Open Panel
                </Button>
              </div>
            </div>

            {/* Credentials */}
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-3">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Username</p>
                    <p className="font-mono text-sm text-foreground">{profile.routerUsername}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => copyToClipboard(profile.routerUsername, "username")}
                >
                  {copied === "username" ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/30 p-3">
                <div className="flex items-center gap-2">
                  <Key className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Password</p>
                    <p className="font-mono text-sm text-foreground">
                      {profile.routerPassword ? (
                        showPassword ? profile.routerPassword : "••••••••"
                      ) : (
                        <span className="text-muted-foreground italic">Not set</span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {profile.routerPassword && (
                    <>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => copyToClipboard(profile.routerPassword, "password")}
                      >
                        {copied === "password" ? (
                          <Check className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* WiFi Info */}
            <div className="flex items-center justify-between rounded-lg border border-primary/20 bg-primary/5 p-3">
              <div className="flex items-center gap-2">
                <Wifi className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">WiFi Channel</p>
                  <p className="text-sm font-medium text-foreground">
                    Channel {profile.wifiChannel} ({profile.wifiFrequency})
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-green-500/10 px-2 py-1 text-xs font-medium text-green-500">
                Active
              </span>
            </div>
          </>
        ) : (
          <>
            {/* Credentials Quick Access */}
            <div className="flex flex-wrap gap-2 rounded-lg border border-border/50 bg-secondary/30 p-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">User:</span>
                <code className="rounded bg-background px-2 py-0.5 text-xs font-mono">
                  {profile.routerUsername}
                </code>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => copyToClipboard(profile.routerUsername, "username")}
                >
                  {copied === "username" ? (
                    <Check className="h-3 w-3 text-green-500" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Pass:</span>
                <code className="rounded bg-background px-2 py-0.5 text-xs font-mono">
                  {showPassword ? profile.routerPassword || "N/A" : "••••••"}
                </code>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-3 w-3" />
                  ) : (
                    <Eye className="h-3 w-3" />
                  )}
                </Button>
                {profile.routerPassword && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => copyToClipboard(profile.routerPassword, "password")}
                  >
                    {copied === "password" ? (
                      <Check className="h-3 w-3 text-green-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </Button>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                className="ml-auto gap-1"
                onClick={openInNewTab}
              >
                <ExternalLink className="h-3 w-3" />
                New Tab
              </Button>
            </div>

            {/* Router iFrame */}
            <div className="relative min-h-[500px] overflow-hidden rounded-lg border border-border/50">
              {iframeLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                  <div className="flex flex-col items-center gap-3">
                    <RefreshCw className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-sm text-muted-foreground">Loading router panel...</p>
                  </div>
                </div>
              )}
              
              {iframeError ? (
                <div className="flex h-[500px] flex-col items-center justify-center gap-4 bg-secondary/30 p-6 text-center">
                  <AlertTriangle className="h-12 w-12 text-warning" />
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Cannot Load Router Panel</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Most routers block embedding for security reasons.
                      <br />
                      Click the button below to open in a new tab.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Button onClick={openInNewTab} className="gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Open in New Tab
                    </Button>
                    <Button variant="outline" onClick={closeRouterPanel}>
                      Close
                    </Button>
                  </div>
                </div>
              ) : (
                <iframe
                  src={routerUrl}
                  className="h-[500px] w-full bg-white"
                  onLoad={handleIframeLoad}
                  onError={handleIframeError}
                  sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
                />
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
