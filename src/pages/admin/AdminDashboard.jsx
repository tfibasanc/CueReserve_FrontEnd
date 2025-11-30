import AdminSidebar from '@/components/AdminSidebar';
import StatCard from '@/components/StatCard';
import { dummyStats } from '@/utils/dummyData';
import { Calendar, Table2, DollarSign, Users } from 'lucide-react';

const AdminDashboard = () => {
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
              value={dummyStats.todayBookings}
              icon={Calendar}
              description="Active reservations today"
            />
            <StatCard
              title="Tables Occupied"
              value={`${dummyStats.currentOccupancy}/${dummyStats.totalTables}`}
              icon={Table2}
              description="Current occupancy"
            />
            <StatCard
              title="Today's Revenue"
              value={`₱${dummyStats.todayRevenue.toLocaleString()}`}
              icon={DollarSign}
              description="Total earnings today"
            />
            <StatCard
              title="Pending Checkouts"
              value={dummyStats.pendingCheckouts}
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
                  <span className="text-3xl font-bold text-primary">₱{dummyStats.weekRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-border/30">
                  <span className="text-muted-foreground font-medium">This Month</span>
                  <span className="text-3xl font-bold text-primary">₱{dummyStats.monthRevenue.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-card to-card/80 border border-border/50 rounded-xl p-6 shadow-soft">
              <h3 className="text-2xl font-bebas tracking-wider mb-6">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border-b border-border/30">
                  <span className="text-muted-foreground">Total Tables</span>
                  <span className="font-bold text-lg">{dummyStats.totalTables}</span>
                </div>
                <div className="flex justify-between items-center p-3 border-b border-border/30">
                  <span className="text-muted-foreground">Available</span>
                  <span className="font-bold text-lg text-success">
                    {dummyStats.totalTables - dummyStats.currentOccupancy}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3">
                  <span className="text-muted-foreground">Occupancy Rate</span>
                  <span className="font-bold text-lg">
                    {Math.round((dummyStats.currentOccupancy / dummyStats.totalTables) * 100)}%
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
