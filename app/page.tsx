"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { NetworkCard } from "@/components/network-card";
import { SettingsDialog } from "@/components/settings-dialog";
import { DataUsageCard } from "@/components/data-usage-card";
import { SpeedTestCard } from "@/components/speed-test-card";
import { RouterPanel } from "@/components/router-panel";
import { ISPPortalCard } from "@/components/isp-portal-card";
import { NetworkOptimizationCard } from "@/components/network-optimization-card";
import {
  Globe,
  Wifi,
  Activity,
  RefreshCw,
  MapPin,
  Server,
  Signal,
  Gauge,
  Copy,
  Check,
} from "lucide-react";
import { UserProfile, NetworkInfo, ISP_LIST, DEFAULT_PROFILE } from "@/lib/types";
import { loadProfile, saveProfile } from "@/lib/storage";

export default function HomePage() {
  const [networkInfo, setNetworkInfo] = useState<NetworkInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [connectionType, setConnectionType] = useState<string>("Unknown");
  const [rtt, setRtt] = useState<number | null>(null);

  // Load profile from localStorage
  useEffect(() => {
    setProfile(loadProfile());
  }, []);

  const handleSaveProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    saveProfile(newProfile);
  };

  const fetchNetworkInfo = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/network");
      const data = await response.json();
      setNetworkInfo(data);
    } catch (error) {
      console.error("Failed to fetch network info:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNetworkInfo();

    // Get connection info from browser API
    if (typeof navigator !== "undefined" && "connection" in navigator) {
      const conn = navigator.connection as {
        effectiveType?: string;
        rtt?: number;
      };
      setConnectionType(conn.effectiveType || "Unknown");
      setRtt(conn.rtt || null);
    }
  }, [fetchNetworkInfo]);

  const copyToClipboard = async () => {
    if (networkInfo?.publicIp) {
      await navigator.clipboard.writeText(networkInfo.publicIp);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isp = ISP_LIST.find((i) => i.value === profile.isp);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">
                NetTools
              </h1>
              <p className="text-xs text-muted-foreground">Network Analyzer</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchNetworkInfo}
              disabled={loading}
              className="gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
            <SettingsDialog profile={profile} onSave={handleSaveProfile} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Status Bar */}
        <div className="mb-6 flex items-center gap-3 rounded-lg border border-success/30 bg-success/5 px-4 py-3">
          <div className="flex h-2 w-2 items-center justify-center relative">
            <span className="absolute h-2 w-2 animate-ping rounded-full bg-success opacity-75" />
            <span className="relative h-2 w-2 rounded-full bg-success" />
          </div>
          <span className="text-sm text-success">Connection Active</span>
          <div className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: isp?.color || "#666" }}
            />
            <span className="text-sm text-muted-foreground">{isp?.label}</span>
          </div>
        </div>

        {/* IP Address Card */}
        <Card className="mb-6 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Globe className="h-4 w-4" />
              Public IP Address
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="font-mono text-3xl font-bold text-foreground sm:text-4xl">
                  {loading ? "Loading..." : networkInfo?.publicIp || "N/A"}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={copyToClipboard}
                  className="h-8 w-8"
                  disabled={!networkInfo?.publicIp}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-success" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {loading
                  ? "Loading location..."
                  : `${networkInfo?.city}, ${networkInfo?.country}`}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <NetworkCard
            title="Connection Type"
            value={connectionType}
            subtitle="Network interface"
            icon={Wifi}
            status={loading ? "loading" : "online"}
          />
          <NetworkCard
            title="Plan Speed"
            value={`${profile.planSpeed} Mbps`}
            subtitle={isp?.label || "ISP"}
            icon={Gauge}
            status="online"
          />
          <NetworkCard
            title="Latency (RTT)"
            value={rtt ? `${rtt} ms` : "N/A"}
            subtitle="Round-trip time"
            icon={Server}
            status={loading ? "loading" : rtt && rtt < 100 ? "online" : "offline"}
          />
          <NetworkCard
            title="Connection Status"
            value="Online"
            subtitle="All systems operational"
            icon={Signal}
            status="online"
          />
        </div>

        {/* Main Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* ISP Portal */}
          <ISPPortalCard
            profile={profile}
            onUpdateQuotaAndUsage={(quota, used) => {
              const updatedProfile = { ...profile, monthlyQuota: quota, usedData: used };
              setProfile(updatedProfile);
              saveProfile(updatedProfile);
            }}
          />

          {/* Data Usage */}
          <DataUsageCard 
            profile={profile} 
            onUpdateUsage={(newUsage) => {
              const updatedProfile = { ...profile, usedData: newUsage };
              setProfile(updatedProfile);
              saveProfile(updatedProfile);
            }}
          />

          {/* Speed Test */}
          <SpeedTestCard planSpeed={profile.planSpeed} />

          {/* Router Access */}
          <RouterPanel profile={profile} />

          {/* Network Optimization */}
          <NetworkOptimizationCard />

          {/* WiFi Channel Recommendations */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base font-semibold">
                <Wifi className="h-4 w-4 text-primary" />
                WiFi Channel Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
                <h4 className="mb-2 text-sm font-medium text-foreground">
                  2.4 GHz - Best Channels
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[1, 6, 11].map((ch) => (
                    <span
                      key={ch}
                      className={`rounded-full px-3 py-1 text-sm font-medium ${
                        profile.wifiChannel === ch && profile.wifiFrequency === "2.4GHz"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      Ch {ch}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Non-overlapping channels for minimal interference
                </p>
              </div>

              <div className="rounded-lg border border-border/50 bg-secondary/30 p-4">
                <h4 className="mb-2 text-sm font-medium text-foreground">
                  5 GHz - Best Channels
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[36, 40, 44, 48, 149, 153, 157, 161].map((ch) => (
                    <span
                      key={ch}
                      className={`rounded-full px-3 py-1 text-sm font-medium ${
                        profile.wifiChannel === ch && profile.wifiFrequency === "5GHz"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      Ch {ch}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  UNII-1 and UNII-3 bands for best performance
                </p>
              </div>

              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
                <p className="text-sm text-foreground">
                  <strong>Current Setting:</strong> Channel {profile.wifiChannel} ({profile.wifiFrequency})
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t border-border/50 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <p className="text-center text-xs text-muted-foreground">
            Configure your settings to display accurate network information
          </p>
        </div>
      </footer>
    </div>
  );
}
