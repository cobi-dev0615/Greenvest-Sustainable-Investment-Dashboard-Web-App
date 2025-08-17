import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  User,
  Settings,
  CreditCard,
  Shield,
  HelpCircle,
  LogOut,
  ChevronDown,
  Star,
  TrendingUp,
  Award,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface UserProfileProps {
  className?: string;
}

export function UserProfile({ className }: UserProfileProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Mock user data
  const user = {
    name: "Jordan Smith",
    email: "jordan.smith@email.com",
    avatar: "/api/placeholder/40/40",
    tier: "Premium",
    impactScore: 87,
    totalInvested: 127650,
    achievements: 3,
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "flex items-center space-x-3 h-auto p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-all duration-200",
            className,
          )}
        >
          <Avatar className="w-8 h-8">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="text-xs font-semibold bg-green-100 text-green-700">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm font-medium text-neutral-900 dark:text-white">
              {user.name}
            </span>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              {user.tier} Member
            </span>
          </div>
          <ChevronDown
            className={cn(
              "w-4 h-4 text-neutral-500 transition-transform duration-200",
              isOpen && "rotate-180",
            )}
          />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-80 p-2" sideOffset={8}>
        {/* User Info Header */}
        <div className="px-3 py-4 border-b border-neutral-100 dark:border-neutral-700">
          <div className="flex items-center space-x-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-sm font-semibold bg-green-100 text-green-700">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h4 className="font-semibold text-neutral-900 dark:text-white">
                  {user.name}
                </h4>
                <Badge
                  variant="outline"
                  className="text-xs bg-green-50 text-green-700 border-green-200"
                >
                  {user.tier}
                </Badge>
              </div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {user.email}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="px-3 py-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg my-2">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="flex items-center justify-center space-x-1">
                <TrendingUp className="w-3 h-3 text-green-600" />
                <span className="text-xs font-semibold text-neutral-900 dark:text-white">
                  ${(user.totalInvested / 1000).toFixed(0)}K
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                Invested
              </p>
            </div>
            <div>
              <div className="flex items-center justify-center space-x-1">
                <Star className="w-3 h-3 text-green-600" />
                <span className="text-xs font-semibold text-neutral-900 dark:text-white">
                  {user.impactScore}
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                Impact Score
              </p>
            </div>
            <div>
              <div className="flex items-center justify-center space-x-1">
                <Award className="w-3 h-3 text-green-600" />
                <span className="text-xs font-semibold text-neutral-900 dark:text-white">
                  {user.achievements}
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                Achievements
              </p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-1">
          <DropdownMenuItem className="cursor-pointer p-3 rounded-lg">
            <User className="w-4 h-4 mr-3 text-neutral-600 dark:text-neutral-400" />
            <span className="font-medium">View Profile</span>
          </DropdownMenuItem>

          <DropdownMenuItem className="cursor-pointer p-3 rounded-lg">
            <TrendingUp className="w-4 h-4 mr-3 text-neutral-600 dark:text-neutral-400" />
            <span className="font-medium">Portfolio Analytics</span>
          </DropdownMenuItem>

          <DropdownMenuItem className="cursor-pointer p-3 rounded-lg">
            <Bell className="w-4 h-4 mr-3 text-neutral-600 dark:text-neutral-400" />
            <div className="flex items-center justify-between flex-1">
              <span className="font-medium">Notifications</span>
              <Badge
                variant="outline"
                className="text-xs bg-green-50 text-green-700 border-green-200"
              >
                3
              </Badge>
            </div>
          </DropdownMenuItem>

          <DropdownMenuItem className="cursor-pointer p-3 rounded-lg">
            <CreditCard className="w-4 h-4 mr-3 text-neutral-600 dark:text-neutral-400" />
            <span className="font-medium">Billing & Payments</span>
          </DropdownMenuItem>

          <DropdownMenuItem className="cursor-pointer p-3 rounded-lg">
            <Settings className="w-4 h-4 mr-3 text-neutral-600 dark:text-neutral-400" />
            <span className="font-medium">Account Settings</span>
          </DropdownMenuItem>

          <DropdownMenuItem className="cursor-pointer p-3 rounded-lg">
            <Shield className="w-4 h-4 mr-3 text-neutral-600 dark:text-neutral-400" />
            <span className="font-medium">Security & Privacy</span>
          </DropdownMenuItem>
        </div>

        <DropdownMenuSeparator className="my-2" />

        {/* Help and Support */}
        <div className="space-y-1">
          <DropdownMenuItem className="cursor-pointer p-3 rounded-lg">
            <HelpCircle className="w-4 h-4 mr-3 text-neutral-600 dark:text-neutral-400" />
            <span className="font-medium">Help & Support</span>
          </DropdownMenuItem>
        </div>

        <DropdownMenuSeparator className="my-2" />

        {/* Logout */}
        <DropdownMenuItem className="cursor-pointer p-3 rounded-lg text-red-600 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-900/20">
          <LogOut className="w-4 h-4 mr-3" />
          <span className="font-medium">Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
