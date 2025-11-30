import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { Button } from '@/components/ui/button';
import LoadingSpinner from '@/components/LoadingSpinner';
import { userService } from '@/services/apiService';
import { Mail, Phone, Eye } from 'lucide-react';
import { toast } from 'sonner';

const ManageCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const data = await userService.getAllUsers();
        setCustomers(data);
      } catch (error) {
        toast.error('Failed to load customers');
        console.error('Error fetching customers:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-5xl font-bebas tracking-wider text-foreground mb-2">Manage Customers</h1>
            <p className="text-muted-foreground text-lg">View and manage customer accounts</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {customers.map((customer) => (
              <div 
                key={customer.id} 
                className="bg-gradient-to-br from-card to-card/80 border border-border/50 rounded-xl p-6 shadow-soft hover:shadow-elevated transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20">
                    <span className="text-2xl font-bebas text-primary">
                      {customer.name.charAt(0)}
                    </span>
                  </div>
                  <Button size="sm" variant="outline" className="hover:bg-primary/10 hover:text-primary hover:border-primary/50">
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                </div>
                <h3 className="text-xl font-bebas tracking-wider mb-3">{customer.name}</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary" />
                    {customer.email}
                  </div>
                  {customer.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-primary" />
                      {customer.phone}
                    </div>
                  )}
                  <div className="pt-3 mt-3 border-t border-border/30">
                    <span className="text-xs">Member since {customer.joinedDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageCustomers;
