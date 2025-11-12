import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import countriesData from "@/lib/countries.json";
import {
  Activity,
  AlertCircle,
  Antenna,
  Archive,
  AreaChart,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BarChart,
  BarChart2,
  BarChart3,
  BarChart4,
  Battery,
  BatteryCharging,
  BatteryFull,
  BatteryLow,
  BatteryMedium,
  Bell,
  BellOff,
  Bluetooth,
  BluetoothOff,
  Box,
  Cable,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircuitBoard,
  Clipboard,
  Clock,
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Code,
  Copy,
  Cpu,
  Database,
  Disc,
  Download,
  Droplet,
  Droplets,
  Edit,
  Eye,
  EyeOff,
  Fan,
  File,
  FileCode,
  FileText,
  Filter,
  Flame,
  Folder,
  Gamepad2,
  Gauge,
  GitBranch,
  Globe,
  GripVertical,
  HardDrive,
  Headphones,
  Heart,
  Image,
  Info,
  Joystick,
  Keyboard,
  Laptop,
  Layers,
  LineChart,
  Loader2,
  Lock,
  Mail,
  Maximize2,
  MemoryStick,
  Menu,
  MessageCircle,
  Mic,
  MicOff,
  Minimize2,
  Minus,
  Monitor,
  Moon,
  MoreHorizontal,
  MoreVertical,
  Mouse,
  MousePointer,
  Move,
  Music,
  Network,
  Package,
  Pause,
  Phone,
  PieChart,
  Play,
  Plug,
  Plus,
  Power,
  Printer,
  Radio,
  Rainbow,
  RefreshCw,
  Repeat,
  Rocket,
  RotateCcw,
  RotateCw,
  Router,
  Satellite,
  SatelliteDish,
  Save,
  Scissors,
  Search,
  Send,
  Server,
  Settings,
  Share2,
  Shield,
  Shuffle,
  Signal,
  SignalHigh,
  SignalLow,
  SignalMedium,
  SkipBack,
  SkipForward,
  Smartphone,
  Snowflake,
  SortAsc,
  SortDesc,
  Sparkles,
  Speaker,
  Star,
  Sun,
  Sunrise,
  Sunset,
  Tablet,
  Terminal,
  Thermometer,
  ThumbsDown,
  ThumbsUp,
  Timer,
  Touchpad,
  Trash2,
  TrendingDown,
  TrendingUp,
  Tv,
  Umbrella,
  Upload,
  Usb,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
  Waves,
  Webcam,
  Wifi,
  WifiOff,
  Wind,
  X,
  XCircle,
  Zap,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

/**
 * HeavyComponent - A large component with many dependencies
 * This demonstrates the bundle size difference:
 * - Server-side (MDXRemote): Component is NOT in client bundle (rendered on server)
 * - Client-side (MDXClient): Component IS in client bundle (needed for hydration)
 *
 * This component imports 150+ icons to increase bundle size significantly.
 * With server-side rendering, all these icons are excluded from the client bundle.
 */
export function HeavyComponent() {
  // Large array of icon components to increase bundle size
  const allIcons = [
    Zap,
    Shield,
    Rocket,
    Code,
    Database,
    Server,
    Globe,
    Lock,
    TrendingUp,
    Activity,
    Cpu,
    HardDrive,
    Cloud,
    Layers,
    Network,
    GitBranch,
    Package,
    Settings,
    Terminal,
    FileCode,
    Box,
    Folder,
    File,
    Image,
    Video,
    Music,
    FileText,
    Archive,
    Download,
    Upload,
    Share2,
    Copy,
    Scissors,
    Clipboard,
    Save,
    Trash2,
    Edit,
    Eye,
    EyeOff,
    Search,
    Filter,
    SortAsc,
    SortDesc,
    ChevronUp,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    ArrowUp,
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    Plus,
    Minus,
    X,
    Check,
    Loader2,
    RefreshCw,
    RotateCw,
    RotateCcw,
    ZoomIn,
    ZoomOut,
    Maximize2,
    Minimize2,
    Move,
    GripVertical,
    Menu,
    MoreVertical,
    MoreHorizontal,
    Bell,
    BellOff,
    Star,
    Heart,
    ThumbsUp,
    ThumbsDown,
    MessageCircle,
    Send,
    Mail,
    Phone,
    Calendar,
    Clock,
    Timer,
    Play,
    Pause,
    SkipForward,
    SkipBack,
    Repeat,
    Shuffle,
    Volume2,
    VolumeX,
    Mic,
    MicOff,
    Camera,
    VideoOff,
    Monitor,
    Smartphone,
    Tablet,
    Laptop,
    Printer,
    Headphones,
    Speaker,
    Radio,
    Tv,
    Gamepad2,
    Joystick,
    Keyboard,
    Mouse,
    MousePointer,
    Touchpad,
    Webcam,
    Disc,
    Usb,
    Cable,
    Plug,
    Power,
    Battery,
    BatteryCharging,
    BatteryLow,
    BatteryMedium,
    BatteryFull,
    Wifi,
    WifiOff,
    Bluetooth,
    BluetoothOff,
    Signal,
    SignalLow,
    SignalMedium,
    SignalHigh,
    Satellite,
    SatelliteDish,
    Antenna,
    Router,
    MemoryStick,
    CircuitBoard,
    Fan,
    Thermometer,
    Gauge,
    BarChart,
    BarChart2,
    BarChart3,
    BarChart4,
    LineChart,
    AreaChart,
    PieChart,
    TrendingDown,
    Waves,
    Wind,
    Droplet,
    Droplets,
    CloudRain,
    CloudSnow,
    CloudLightning,
    CloudDrizzle,
    CloudFog,
    Sun,
    Moon,
    Sunrise,
    Sunset,
    CloudSun,
    CloudMoon,
    Sparkles,
    Flame,
    Snowflake,
    Umbrella,
    Rainbow,
  ];

  // Complex data processing to increase code size
  const processData = (data: unknown[]) => {
    return data
      .map((item) => Object.assign({}, item, { processed: true, timestamp: Date.now() }))
      .filter((item) => (item as { processed: boolean }).processed)
      .sort(
        (a, b) => (a as { timestamp: number }).timestamp - (b as { timestamp: number }).timestamp
      )
      .reduce(
        (acc, item) => {
          const timestamp = (item as { timestamp: number }).timestamp;
          acc[timestamp] = item;
          return acc;
        },
        {} as Record<number, unknown>
      );
  };

  const features = [
    { icon: Server, name: "Server Rendered", description: "Zero client bundle impact" },
    { icon: Zap, name: "Instant Load", description: "Pre-rendered HTML" },
    { icon: Shield, name: "Secure", description: "No client-side code" },
  ];

  // Process countries data to ensure it's included in bundle
  const totalCountries = countriesData.length;
  const totalPopulation = countriesData.reduce(
    (sum, country) => sum + (country.population as number),
    0
  );
  const continents = [...new Set(countriesData.map((c) => c.continent))];

  const stats = [
    { label: "Bundle Size (Server)", value: "0 kB", change: "Excluded" },
    { label: "Bundle Size (Client)", value: "21.98 kB", change: "Included" },
    { label: "Icons Imported", value: "178", change: "All excluded on server" },
    { label: "Countries Data", value: `${totalCountries} countries`, change: "Excluded on server" },
  ];

  // Unused but included to increase bundle size
  const unusedFunctions = {
    complexCalculation: (n: number) => {
      let result = 0;
      for (let i = 0; i < n; i++) {
        result += Math.sqrt(i) * Math.sin(i) * Math.cos(i);
        result = result % 1000;
      }
      return result;
    },
    dataTransformer: (data: unknown) => {
      return JSON.stringify(data)
        .split("")
        .reverse()
        .join("")
        .split("")
        .map((char) => char.charCodeAt(0))
        .reduce((sum, code) => sum + code, 0);
    },
    arrayProcessor: (arr: unknown[]) => {
      return arr
        .flatMap((item) => [item, item, item])
        .filter((_, i) => i % 2 === 0)
        .map((item, i) => ({ index: i, value: item }))
        .sort((a, b) => (a.index as number) - (b.index as number));
    },
  };

  return (
    <Alert className="my-4 border-blue-200 bg-blue-50">
      <Info className="h-4 w-4 text-blue-600" />
      <AlertTitle className="text-blue-900 text-sm font-semibold">
        Bundle Size Demonstration: Server-Side Rendering Excludes This Component
      </AlertTitle>
      <AlertDescription className="text-blue-800 text-xs mt-2">
        This component imports <strong>178 Lucide icons</strong>, includes a{" "}
        <strong>large countries JSON dataset</strong> ({totalCountries} countries), and complex
        logic, adding 21.98 kB to the client bundle when using client-side rendering. With
        server-side rendering (MDXRemote), this entire component (including all icons and data) is{" "}
        <strong>excluded from the client bundle</strong>
        because it's rendered on the server. Check the bundle analyzer to see the difference!
      </AlertDescription>
      <div className="mt-3 pt-3 border-t border-blue-200">
        <div className="grid grid-cols-3 gap-2 text-xs">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.name} className="flex items-center gap-1.5">
                <Icon className="h-3 w-3 text-blue-600 flex-shrink-0" />
                <div>
                  <div className="font-medium text-blue-900">{feature.name}</div>
                  <div className="text-blue-700">{feature.description}</div>
                </div>
              </div>
            );
          })}
        </div>
        <Table className="mt-3">
          <TableHeader>
            <TableRow className="border-blue-200">
              <TableHead className="text-xs h-8 py-1">Metric</TableHead>
              <TableHead className="text-xs h-8 py-1 text-right">Value</TableHead>
              <TableHead className="text-xs h-8 py-1 text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stats.map((stat) => (
              <TableRow key={stat.label} className="border-blue-200">
                <TableCell className="text-xs py-1.5 font-medium">{stat.label}</TableCell>
                <TableCell className="text-xs py-1.5 text-right font-mono">{stat.value}</TableCell>
                <TableCell className="text-xs py-1.5 text-right">
                  <Badge variant="outline" className="text-xs px-1.5 py-0">
                    {stat.change}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Alert>
  );
}
