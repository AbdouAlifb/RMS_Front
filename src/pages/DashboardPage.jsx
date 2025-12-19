import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import Card, { CardTitle, CardDescription } from '../components/Card';
import { 
  Users, 
  Shield, 
  Menu, 
  TrendingUp, 
  FileText, 
  Clock,
  ArrowUpRight,
  BarChart3,
} from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, trend, trendUp, color }) => {
  const colorClasses = {
    primary: 'from-primary-500 to-primary-600',
    emerald: 'from-emerald-500 to-emerald-600',
    amber: 'from-amber-500 to-amber-600',
    rose: 'from-rose-500 to-rose-600',
  };

  return (
    <Card className="relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-3xl font-display font-bold text-slate-900 mt-2">{value}</p>
          {trend && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
              <ArrowUpRight className={`w-4 h-4 ${!trendUp && 'rotate-180'}`} />
              <span>{trend}</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </Card>
  );
};

const DashboardPage = () => {
  const { user, isSuperAdmin } = useAuth();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-6 text-white">
        <h2 className="font-display font-bold text-2xl">
          Welcome back, {user?.username}! 👋
        </h2>
        <p className="text-primary-100 mt-1">
          Here's what's happening with your dashboard today.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Claims"
          value="1,284"
          icon={FileText}
          trend="+12.5% from last month"
          trendUp={true}
          color="primary"
        />
        <StatCard
          title="Processing"
          value="64"
          icon={Clock}
          trend="-3.2% from last week"
          trendUp={false}
          color="amber"
        />
        <StatCard
          title="Approved"
          value="892"
          icon={TrendingUp}
          trend="+8.1% from last month"
          trendUp={true}
          color="emerald"
        />
        <StatCard
          title="Total Value"
          value="$2.4M"
          icon={BarChart3}
          trend="+18.2% from last quarter"
          trendUp={true}
          color="rose"
        />
      </div>

      {/* Quick actions for Super Admin */}
      {isSuperAdmin() && (
        <div>
          <h3 className="font-display font-semibold text-lg text-slate-900 mb-4">
            Administration Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg hover:border-primary-200 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                  <Users className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Manage system users</CardDescription>
                </div>
              </div>
            </Card>
            
            <Card className="hover:shadow-lg hover:border-primary-200 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                  <Shield className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <CardTitle>Role Management</CardTitle>
                  <CardDescription>Configure user roles</CardDescription>
                </div>
              </div>
            </Card>
            
            <Card className="hover:shadow-lg hover:border-primary-200 transition-all cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center group-hover:bg-amber-200 transition-colors">
                  <Menu className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <CardTitle>Menu Management</CardTitle>
                  <CardDescription>Configure navigation</CardDescription>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Recent activity */}
      <Card>
        <CardTitle className="mb-4">Recent Activity</CardTitle>
        <div className="space-y-4">
          {[
            { action: 'New claim submitted', time: '2 minutes ago', type: 'info' },
            { action: 'Claim #1234 approved', time: '15 minutes ago', type: 'success' },
            { action: 'Monthly report generated', time: '1 hour ago', type: 'info' },
            { action: 'User john.doe logged in', time: '2 hours ago', type: 'default' },
            { action: 'System backup completed', time: '4 hours ago', type: 'success' },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  item.type === 'success' ? 'bg-emerald-500' : 
                  item.type === 'info' ? 'bg-primary-500' : 'bg-slate-400'
                }`} />
                <span className="text-sm text-slate-700">{item.action}</span>
              </div>
              <span className="text-sm text-slate-500">{item.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default DashboardPage;
