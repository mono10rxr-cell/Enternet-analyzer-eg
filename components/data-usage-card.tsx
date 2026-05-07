"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Database, TrendingUp, Calendar, Plus, Minus, Edit3, Check, X } from "lucide-react";
import { UserProfile } from "@/lib/types";

interface DataUsageCardProps {
  profile: UserProfile;
  onUpdateUsage: (newUsage: number) => void;
}

export function DataUsageCard({ profile, onUpdateUsage }: DataUsageCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempUsage, setTempUsage] = useState(profile.usedData.toString());
  
  const usedPercentage = Math.min((profile.usedData / profile.monthlyQuota) * 100, 100);
  const remainingData = Math.max(profile.monthlyQuota - profile.usedData, 0);
  
  // Calculate days left in month
  const now = new Date();
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const daysRemaining = lastDay.getDate() - now.getDate();
  
  // Daily budget
  const dailyBudget = daysRemaining > 0 ? (remainingData / daysRemaining).toFixed(1) : "0";
  
  // Status color based on usage
  const getStatusColor = () => {
    if (usedPercentage >= 90) return "text-red-500";
    if (usedPercentage >= 75) return "text-amber-500";
    return "text-green-500";
  };

  const getProgressColor = () => {
    if (usedPercentage >= 90) return "bg-red-500";
    if (usedPercentage >= 75) return "bg-amber-500";
    return "bg-green-500";
  };

  const handleQuickAdd = (amount: number) => {
    const newUsage = Math.min(Math.max(profile.usedData + amount, 0), profile.monthlyQuota);
    onUpdateUsage(newUsage);
  };

  const handleSaveUsage = () => {
    const newUsage = parseFloat(tempUsage);
    if (!isNaN(newUsage) && newUsage >= 0) {
      onUpdateUsage(Math.min(newUsage, profile.monthlyQuota));
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setTempUsage(profile.usedData.toString());
    setIsEditing(false);
  };

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-base font-semibold">
            <Database className="h-4 w-4 text-primary" />
            Monthly Data Usage
          </div>
          {!isEditing && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => {
                setTempUsage(profile.usedData.toString());
                setIsEditing(true);
              }}
            >
              <Edit3 className="h-4 w-4" />
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Main usage display */}
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={tempUsage}
              onChange={(e) => setTempUsage(e.target.value)}
              className="max-w-[120px] font-mono text-lg"
              min={0}
              max={profile.monthlyQuota}
              step={0.1}
            />
            <span className="text-lg text-muted-foreground">/ {profile.monthlyQuota} GB</span>
            <div className="ml-auto flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-green-500"
                onClick={handleSaveUsage}
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-red-500"
                onClick={handleCancelEdit}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-end justify-between">
            <div>
              <span className={`text-3xl font-bold ${getStatusColor()}`}>
                {profile.usedData.toFixed(1)}
              </span>
              <span className="text-lg text-muted-foreground"> / {profile.monthlyQuota} GB</span>
            </div>
            <span className={`text-sm font-medium ${getStatusColor()}`}>
              {usedPercentage.toFixed(0)}% used
            </span>
          </div>
        )}

        {/* Quick add/remove buttons */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuickAdd(-1)}
            disabled={profile.usedData <= 0}
            className="gap-1"
          >
            <Minus className="h-3 w-3" />
            1 GB
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuickAdd(1)}
            disabled={profile.usedData >= profile.monthlyQuota}
            className="gap-1"
          >
            <Plus className="h-3 w-3" />
            1 GB
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuickAdd(5)}
            disabled={profile.usedData >= profile.monthlyQuota}
            className="gap-1"
          >
            <Plus className="h-3 w-3" />
            5 GB
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuickAdd(10)}
            disabled={profile.usedData >= profile.monthlyQuota}
            className="gap-1"
          >
            <Plus className="h-3 w-3" />
            10 GB
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onUpdateUsage(0)}
            className="ml-auto text-xs"
          >
            Reset
          </Button>
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="h-3 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className={`h-full transition-all duration-300 ${getProgressColor()}`}
              style={{ width: `${usedPercentage}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 GB</span>
            <span>{profile.monthlyQuota} GB</span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="rounded-lg border border-border/50 bg-secondary/30 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3" />
              Remaining
            </div>
            <p className="mt-1 text-xl font-bold text-foreground">
              {remainingData.toFixed(1)} <span className="text-sm font-normal">GB</span>
            </p>
          </div>
          <div className="rounded-lg border border-border/50 bg-secondary/30 p-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              Daily Budget
            </div>
            <p className="mt-1 text-xl font-bold text-foreground">
              {dailyBudget} <span className="text-sm font-normal">GB/day</span>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          {daysRemaining} days remaining this month
        </p>
      </CardContent>
    </Card>
  );
}
