"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Settings, Save, Eye, EyeOff } from "lucide-react";
import { UserProfile, ISP_LIST, RECOMMENDED_CHANNELS_24GHZ, RECOMMENDED_CHANNELS_5GHZ } from "@/lib/types";

interface SettingsDialogProps {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
}

export function SettingsDialog({ profile, onSave }: SettingsDialogProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [showPassword, setShowPassword] = useState(false);

  const handleSave = () => {
    onSave(formData);
    setOpen(false);
  };

  const channels = formData.wifiFrequency === "2.4GHz" 
    ? RECOMMENDED_CHANNELS_24GHZ 
    : RECOMMENDED_CHANNELS_5GHZ;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Settings className="h-4 w-4" />
          Settings
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Network Settings</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          {/* Router Settings */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Router Settings</h3>
            <div className="grid gap-3">
              <div className="grid gap-2">
                <Label htmlFor="routerIp">Router IP Address</Label>
                <Input
                  id="routerIp"
                  value={formData.routerIp}
                  onChange={(e) => setFormData({ ...formData, routerIp: e.target.value })}
                  placeholder="192.168.1.1"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="routerUsername">Admin Username</Label>
                <Input
                  id="routerUsername"
                  value={formData.routerUsername}
                  onChange={(e) => setFormData({ ...formData, routerUsername: e.target.value })}
                  placeholder="admin"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="routerPassword">Admin Password</Label>
                <div className="relative">
                  <Input
                    id="routerPassword"
                    type={showPassword ? "text" : "password"}
                    value={formData.routerPassword}
                    onChange={(e) => setFormData({ ...formData, routerPassword: e.target.value })}
                    placeholder="Enter router password"
                    className="pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* ISP Settings */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Internet Provider</h3>
            <div className="grid gap-3">
              <div className="grid gap-2">
                <Label htmlFor="isp">ISP Provider</Label>
                <Select
                  value={formData.isp}
                  onValueChange={(value) => setFormData({ ...formData, isp: value as UserProfile["isp"] })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select ISP" />
                  </SelectTrigger>
                  <SelectContent>
                    {ISP_LIST.map((isp) => (
                      <SelectItem key={isp.value} value={isp.value}>
                        <div className="flex items-center gap-2">
                          <div 
                            className="h-3 w-3 rounded-full" 
                            style={{ backgroundColor: isp.color }}
                          />
                          {isp.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="planSpeed">Plan Speed (Mbps)</Label>
                <Input
                  id="planSpeed"
                  type="number"
                  value={formData.planSpeed}
                  onChange={(e) => setFormData({ ...formData, planSpeed: Number(e.target.value) })}
                  placeholder="30"
                />
              </div>
            </div>
          </div>

          {/* Data Usage */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Monthly Data Usage</h3>
            <div className="grid gap-3">
              <div className="grid gap-2">
                <Label htmlFor="monthlyQuota">Monthly Quota (GB)</Label>
                <Input
                  id="monthlyQuota"
                  type="number"
                  value={formData.monthlyQuota}
                  onChange={(e) => setFormData({ ...formData, monthlyQuota: Number(e.target.value) })}
                  placeholder="140"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="usedData">Used Data (GB)</Label>
                <Input
                  id="usedData"
                  type="number"
                  step="0.1"
                  value={formData.usedData}
                  onChange={(e) => setFormData({ ...formData, usedData: Number(e.target.value) })}
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          {/* WiFi Settings */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">WiFi Settings</h3>
            <div className="grid gap-3">
              <div className="grid gap-2">
                <Label htmlFor="wifiFrequency">WiFi Frequency</Label>
                <Select
                  value={formData.wifiFrequency}
                  onValueChange={(value) => setFormData({ 
                    ...formData, 
                    wifiFrequency: value as "2.4GHz" | "5GHz",
                    wifiChannel: value === "2.4GHz" ? 6 : 36
                  })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2.4GHz">2.4 GHz (Better range)</SelectItem>
                    <SelectItem value="5GHz">5 GHz (Faster speed)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="wifiChannel">WiFi Channel (Recommended)</Label>
                <Select
                  value={String(formData.wifiChannel)}
                  onValueChange={(value) => setFormData({ ...formData, wifiChannel: Number(value) })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select channel" />
                  </SelectTrigger>
                  <SelectContent>
                    {channels.map((ch) => (
                      <SelectItem key={ch} value={String(ch)}>
                        Channel {ch}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  These are non-overlapping channels for best performance
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
