import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import StatCard from '@/components/StatCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import { statsService } from '@/services/apiService';
import { Calendar, Table2, DollarSign, Users } from 'lucide-react';
import { toast } from 'sonner';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    todayBookings: 0,
    currentOccupancy: 0,
    totalTables: 0,
    pendingCheckouts: 0,
    todayRevenue: 0,
    weekRevenue: 0,
    monthRevenue: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await statsService.getDashboardStats();
        setStats(data);
      } catch (error) {
        toast.error('Failed to load dashboard stats');
        console.error('Error fetching stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);
  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-5xl font-bebas tracking-wider text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground text-lg">Welcome to CueReserve Admin Panel</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <StatCard
            title="Today's Bookings"
            value={stats.todayBookings}
              icon={Calendar}
              description="Active reservations today"
            />
            <StatCard
              title="Tables Occupied"
              value={`${stats.currentOccupancy}/${stats.totalTables}`}
              icon={Table2}
              description="Current occupancy"
            />
            <StatCard
              title="Today's Revenue"
              value={`₱${stats.todayRevenue.toLocaleString()}`}
              icon={DollarSign}
              description="Total earnings today"
            />
            <StatCard
              title="Pending Checkouts"
              value={stats.pendingCheckouts}
              icon={Users}
              description="Tables ready for checkout"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="bg-gradient-to-br from-card to-card/80 border border-border/50 rounded-xl p-6 shadow-soft">
              <h3 className="text-2xl font-bebas tracking-wider mb-6">Revenue Overview</h3>
              <div className="space-y-5">
                <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-border/30">
                  <span className="text-muted-foreground font-medium">This Week</span>
                  <span className="text-3xl font-bold text-primary">₱{stats.weekRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-border/30">
                  <span className="text-muted-foreground font-medium">This Month</span>
                  <span className="text-3xl font-bold text-primary">₱{stats.monthRevenue.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-card to-card/80 border border-border/50 rounded-xl p-6 shadow-soft">
              <h3 className="text-2xl font-bebas tracking-wider mb-6">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border-b border-border/30">
                  <span className="text-muted-foreground">Total Tables</span>
                  <span className="font-bold text-lg">{stats.totalTables}</span>
                </div>
                <div className="flex justify-between items-center p-3 border-b border-border/30">
                  <span className="text-muted-foreground">Available</span>
                  <span className="font-bold text-lg text-success">
                    {stats.totalTables - stats.currentOccupancy}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3">
                  <span className="text-muted-foreground">Occupancy Rate</span>
                  <span className="font-bold text-lg">
                    {Math.round((stats.currentOccupancy / stats.totalTables) * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
