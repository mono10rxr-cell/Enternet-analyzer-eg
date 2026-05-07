export interface UserProfile {
  routerIp: string;
  routerUsername: string;
  routerPassword: string;
  isp: "WE" | "Orange" | "Etisalat" | "Vodafone";
  monthlyQuota: number; // in GB
  usedData: number; // in GB
  planSpeed: number; // in Mbps
  wifiChannel: number;
  wifiFrequency: "2.4GHz" | "5GHz";
}

export interface SpeedTestResult {
  downloadSpeed: number;
  uploadSpeed: number;
  ping: number;
  jitter: number;
  timestamp: Date;
}

export interface NetworkInfo {
  publicIp: string;
  city: string;
  region: string;
  country: string;
  countryCode: string;
  isp: string;
  timezone: string;
  latitude: number;
  longitude: number;
}

export const ISP_LIST = [
  { value: "WE", label: "WE (Telecom Egypt)", color: "#00a651" },
  { value: "Orange", label: "Orange Egypt", color: "#ff6600" },
  { value: "Etisalat", label: "Etisalat Misr", color: "#5cb300" },
  { value: "Vodafone", label: "Vodafone Egypt", color: "#e60000" },
] as const;

export const WIFI_CHANNELS_24GHZ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
export const WIFI_CHANNELS_5GHZ = [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165];

export const RECOMMENDED_CHANNELS_24GHZ = [1, 6, 11]; // Non-overlapping channels
export const RECOMMENDED_CHANNELS_5GHZ = [36, 40, 44, 48, 149, 153, 157, 161, 165];

export const DEFAULT_PROFILE: UserProfile = {
  routerIp: "192.168.1.1",
  routerUsername: "admin",
  routerPassword: "",
  isp: "WE",
  monthlyQuota: 140,
  usedData: 0,
  planSpeed: 30,
  wifiChannel: 6,
  wifiFrequency: "2.4GHz",
};
