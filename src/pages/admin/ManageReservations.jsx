import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import LoadingSpinner from '@/components/LoadingSpinner';
import { bookingService } from '@/services/apiService';
import { Check, X } from 'lucide-react';
import { toast } from 'sonner';

const ManageReservations = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await bookingService.getAllBookings();
        setBookings(data);
      } catch (error) {
        toast.error('Failed to load bookings');
        console.error('Error fetching bookings:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const handleApprove = (bookingId) => {
    toast.success('Reservation approved');
  };

  const handleCancel = (bookingId) => {
    toast.success('Reservation cancelled');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-500';
      case 'Pending':
        return 'bg-yellow-500';
      case 'Completed':
        return 'bg-blue-500';
      case 'Cancelled':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-5xl font-bebas tracking-wider text-foreground mb-2">Manage Reservations</h1>
            <p className="text-muted-foreground text-lg">View and manage all table reservations</p>
          </div>

          <div className="bg-gradient-to-br from-card to-card/80 border border-border/50 rounded-xl overflow-hidden shadow-soft">
            <table className="w-full">
              <thead className="bg-muted/50 backdrop-blur-sm">
                <tr>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Reference</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Customer</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Table</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Date & Time</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Duration</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Amount</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Status</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-t border-border/30 hover:bg-muted/20 transition-colors">
                    <td className="p-5 font-medium text-foreground">{booking.referenceNumber}</td>
                    <td className="p-5">
                      <div>
                        <div className="font-medium text-foreground">{booking.userName}</div>
                        <div className="text-sm text-muted-foreground">{booking.userEmail}</div>
                      </div>
                    </td>
                    <td className="p-5 text-muted-foreground">{booking.tableName}</td>
                    <td className="p-5">
                      <div>
                        <div className="text-foreground">{booking.date}</div>
                        <div className="text-sm text-muted-foreground">{booking.startTime}</div>
                      </div>
                    </td>
                    <td className="p-5 text-muted-foreground">{booking.duration}h</td>
                    <td className="p-5 font-semibold text-primary">₱{booking.totalAmount}</td>
                    <td className="p-5">
                      <Badge className={getStatusColor(booking.status)}>
                        {booking.status}
                      </Badge>
                    </td>
                    <td className="p-5">
                      {booking.status === 'Pending' && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleApprove(booking.id)}
                            className="hover:bg-success/10 hover:text-success hover:border-success/50"
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleCancel(booking.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageReservations;
