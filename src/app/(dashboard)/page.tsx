import ActivityLog from "@/components/dashboard/main/activity-log";
import AppealsOverview from "@/components/dashboard/main/appeals-overview";
import RecentPublications from "@/components/dashboard/main/recent-publications";
import StatsGrid from "@/components/dashboard/main/stats-grid";
import VisitSite from "@/components/dashboard/main/visit-site";
import WelcomeHeader from "@/components/dashboard/main/welcome-header";


export default function DashboardPage() {
  return (
    <div className="space-y-7">
      {/* Welcome and date */}
      <WelcomeHeader />

      {/* Statistics */}
      <StatsGrid />

      {/* Appeals and publications */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <AppealsOverview />
        <RecentPublications />
      </div>

      {/* Activity and academy website */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <ActivityLog />
        <VisitSite />
      </div>
    </div>
  );
}
