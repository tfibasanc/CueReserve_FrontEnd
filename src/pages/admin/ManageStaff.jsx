import { useState } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const ManageStaff = () => {
  const [staff] = useState([
    { id: 1, name: 'Admin User', email: 'admin@cuereserve.com', role: 'Admin', status: 'Active' },
  ]);

  const handleEdit = (staffId) => {
    toast.info(`Edit staff ${staffId}`);
  };

  const handleDelete = (staffId) => {
    toast.success(`Staff member removed`);
  };

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-5xl font-bebas tracking-wider text-foreground mb-2">Manage Staff</h1>
              <p className="text-muted-foreground text-lg">Manage staff accounts and permissions</p>
            </div>
            <Button variant="premium" size="lg">
              <Plus className="mr-2 h-4 w-4" />
              Add Staff Member
            </Button>
          </div>

          <div className="bg-gradient-to-br from-card to-card/80 border border-border/50 rounded-xl overflow-hidden shadow-soft">
            <table className="w-full">
              <thead className="bg-muted/50 backdrop-blur-sm">
                <tr>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Name</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Email</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Role</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Status</th>
                  <th className="text-left p-5 font-semibold text-sm uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {staff.map((member) => (
                  <tr key={member.id} className="border-t border-border/30 hover:bg-muted/20 transition-colors">
                    <td className="p-5 font-medium text-foreground">{member.name}</td>
                    <td className="p-5 text-muted-foreground">{member.email}</td>
                    <td className="p-5 text-muted-foreground">{member.role}</td>
                    <td className="p-5">
                      <Badge variant="default" className="font-medium">{member.status}</Badge>
                    </td>
                    <td className="p-5">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(member.id)}
                          className="hover:bg-primary/10 hover:text-primary hover:border-primary/50"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(member.id)}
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

export default ManageStaff;
