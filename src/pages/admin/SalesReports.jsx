import AdminSidebar from '@/components/AdminSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { dummyStats, dummyBookings } from '@/utils/dummyData';
import { TrendingUp, DollarSign, Calendar, Users } from 'lucide-react';

const SalesReports = () => {
  const completedBookings = dummyBookings.filter((b) => b.status === 'Completed');
  const totalRevenue = completedBookings.reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-5xl font-bebas tracking-wider text-foreground mb-2">Sales Reports</h1>
            <p className="text-muted-foreground text-lg">View revenue and booking statistics</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 shadow-soft">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">₱{totalRevenue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">All time earnings</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 shadow-soft">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Monthly Revenue</CardTitle>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">₱{dummyStats.monthRevenue.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">This month</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 shadow-soft">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Completed Bookings</CardTitle>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{completedBookings.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Total bookings</p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 shadow-soft">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Booking Value</CardTitle>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  ₱{completedBookings.length > 0 ? Math.round(totalRevenue / completedBookings.length) : 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Per booking</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 shadow-soft">
              <CardHeader>
                <CardTitle className="text-2xl font-bebas tracking-wider">Revenue by Period</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-border/30">
                    <span className="font-medium">Today</span>
                    <span className="text-2xl font-bold text-primary">₱{dummyStats.todayRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-border/30">
                    <span className="font-medium">This Week</span>
                    <span className="text-2xl font-bold text-primary">₱{dummyStats.weekRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-border/30">
                    <span className="font-medium">This Month</span>
                    <span className="text-2xl font-bold text-primary">₱{dummyStats.monthRevenue.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-gradient-to-br from-card to-card/80 shadow-soft">
              <CardHeader>
                <CardTitle className="text-2xl font-bebas tracking-wider">Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {completedBookings.slice(0, 5).map((booking) => (
                    <div key={booking.id} className="flex justify-between items-center p-4 border border-border/30 rounded-lg hover:bg-muted/20 transition-colors">
                      <div>
                        <div className="font-medium">{booking.referenceNumber}</div>
                        <div className="text-sm text-muted-foreground">{booking.tableName}</div>
                      </div>
                      <span className="font-bold text-lg text-primary">₱{booking.totalAmount}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesReports;
