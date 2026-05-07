"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  ExternalLink, 
  Globe, 
  Phone, 
  User, 
  Key,
  RefreshCw,
  X,
  Smartphone
} from "lucide-react";
import { UserProfile, ISP_LIST } from "@/lib/types";

interface ISPPortalCardProps {
  profile: UserProfile;
  onUpdateQuotaAndUsage: (quota: number, used: number) => void;
}

// ISP Portal URLs and info
const ISP_PORTALS = {
  WE: {
    portal: "https://my.te.eg",
    app: "https://play.google.com/store/apps/details?id=com.te.te_app",
    ussd: "*999#",
    hotline: "19777",
    color: "#00a651",
  },
  Orange: {
    portal: "https://my.orange.eg",
    app: "https://play.google.com/store/apps/details?id=com.mobinil.app",
    ussd: "*100#",
    hotline: "110",
    color: "#ff6600",
  },
  Etisalat: {
    portal: "https://my.etisalat.eg",
    app: "https://play.google.com/store/apps/details?id=com.etisalat.mobilewallet",
    ussd: "*888#",
    hotline: "333",
    color: "#5cb300",
  },
  Vodafone: {
    portal: "https://web.vodafone.com.eg",
    app: "https://play.google.com/store/apps/details?id=com.myvodafoneapp",
    ussd: "*888#",
    hotline: "888",
    color: "#e60000",
  },
};

export function ISPPortalCard({ profile, onUpdateQuotaAndUsage }: ISPPortalCardProps) {
  const [showInputs, setShowInputs] = useState(false);
  const [quotaInput, setQuotaInput] = useState(profile.monthlyQuota.toString());
  const [usedInput, setUsedInput] = useState(profile.usedData.toString());
  const [isLoading, setIsLoading] = useState(false);

  const ispInfo = ISP_PORTALS[profile.isp];
  const ispLabel = ISP_LIST.find(i => i.value === profile.isp)?.label || profile.isp;

  const handleOpenPortal = () => {
    window.open(ispInfo.portal, "_blank", "noopener,noreferrer");
  };

  const handleOpenApp = () => {
    window.open(ispInfo.app, "_blank", "noopener,noreferrer");
  };

  const handleUpdateFromPortal = () => {
    setShowInputs(true);
    setQuotaInput(profile.monthlyQuota.toString());
    setUsedInput(profile.usedData.toString());
  };

  const handleSaveValues = () => {
    const quota = parseFloat(quotaInput);
    const used = parseFloat(usedInput);
    
    if (!isNaN(quota) && !isNaN(used) && quota > 0 && used >= 0) {
      setIsLoading(true);
      setTimeout(() => {
        onUpdateQuotaAndUsage(quota, Math.min(used, quota));
        setShowInputs(false);
        setIsLoading(false);
      }, 500);
    }
  };

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-base font-semibold">
            <Globe className="h-4 w-4" style={{ color: ispInfo.color }} />
            {ispLabel}
          </div>
          <div 
            className="h-2 w-2 rounded-full animate-pulse"
            style={{ backgroundColor: ispInfo.color }}
          />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Quick info */}
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Phone className="h-3 w-3" />
            <span>{ispInfo.hotline}</span>
          </div>
          <div className="flex items-center gap-1">
            <Key className="h-3 w-3" />
            <span>{ispInfo.ussd}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleOpenPortal}
            className="gap-2"
          >
            <ExternalLink className="h-4 w-4" />
            My Account
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleOpenApp}
            className="gap-2"
          >
            <Smartphone className="h-4 w-4" />
            Mobile App
          </Button>
        </div>

        {/* Update from portal section */}
        {showInputs ? (
          <div className="space-y-3 rounded-lg border border-border/50 bg-secondary/30 p-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Update from ISP Portal</p>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setShowInputs(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">
                  Monthly Quota (GB)
                </Label>
                <Input
                  type="number"
                  value={quotaInput}
                  onChange={(e) => setQuotaInput(e.target.value)}
                  className="h-9"
                  min={1}
                  step={1}
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">
                  Used Data (GB)
                </Label>
                <Input
                  type="number"
                  value={usedInput}
                  onChange={(e) => setUsedInput(e.target.value)}
                  className="h-9"
                  min={0}
                  step={0.1}
                />
              </div>
            </div>

            <Button
              onClick={handleSaveValues}
              disabled={isLoading}
              className="w-full gap-2"
              size="sm"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Values"
              )}
            </Button>
          </div>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            onClick={handleUpdateFromPortal}
            className="w-full gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Sync from ISP Portal
          </Button>
        )}

        <p className="text-center text-xs text-muted-foreground">
          Open your ISP portal, check your quota, then enter the values here
        </p>
      </CardContent>
    </Card>
  );
}
