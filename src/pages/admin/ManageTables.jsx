import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import LoadingSpinner from '@/components/LoadingSpinner';
import { tableService } from '@/services/apiService';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const ManageTables = () => {
  const [tables, setTables] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTables = async () => {
      try {
        const data = await tableService.getAllTables();
        setTables(data);
      } catch (error) {
        toast.error('Failed to load tables');
        console.error('Error fetching tables:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTables();
  }, []);

  const handleEdit = (tableId) => {
    toast.info(`Edit table ${tableId}`);
  };

  const handleDelete = (tableId) => {
    toast.success(`Table ${tableId} deleted`);
  };

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-5xl font-bebas tracking-wider text-foreground mb-2">Manage Tables</h1>
              <p className="text-muted-foreground text-lg">Add, edit, or remove billiards tables</p>
            </div>
            <Button variant="premium" size="lg">
              <Plus className="mr-2 h-4 w-4" />
              Add New Table
            </Button>
          </div>

          <div className="bg-gradient-to-br from-card to-card/80 border border-border/50 rounded-xl overflow-hidden shadow-soft">
            <table className="w-full">
              <thead className="bg-muted/50 backdrop-blur-sm">
                <tr>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Table Name</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Type</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Status</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Capacity</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Hourly Rate</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tables.map((table) => (
                  <tr key={table.id} className="border-t border-border/30 hover:bg-muted/20 transition-colors">
                    <td className="p-5 font-medium text-foreground">{table.name}</td>
                    <td className="p-5 text-muted-foreground">{table.type}</td>
                    <td className="p-5">
                      <Badge 
                        variant={table.status === 'Available' ? 'default' : 'secondary'}
                        className="font-medium"
                      >
                        {table.status}
                      </Badge>
                    </td>
                    <td className="p-5 text-muted-foreground">{table.capacity} players</td>
                    <td className="p-5 font-semibold text-primary">₱{table.hourlyRate}</td>
                    <td className="p-5">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(table.id)}
                          className="hover:bg-primary/10 hover:text-primary hover:border-primary/50"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(table.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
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

export default ManageTables;
