import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/layout/Header';
import { motion } from 'framer-motion';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, Users, Activity, TrendingUp, Shield } from 'lucide-react';

interface UserProfile {
  id: string;
  user_id: string;
  full_name: string;
  age: number;
  gender: string;
  weight: number;
  height: number | null;
  goal: string;
  diet_budget: string;
  target_weight: number | null;
  created_at: string;
}

interface CheckinSummary {
  user_id: string;
  total_checkins: number;
  workouts_done: number;
  diets_followed: number;
}

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [checkinMap, setCheckinMap] = useState<Record<string, CheckinSummary>>({});

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/auth');
      return;
    }

    // Check admin role
    supabase
      .from('user_roles' as any)
      .select('role')
      .eq('user_id', user.id)
      .eq('role', 'admin')
      .then(({ data, error }) => {
        if (error || !data || data.length === 0) {
          navigate('/dashboard');
          return;
        }
        setIsAdmin(true);
        setChecking(false);
        fetchData();
      });
  }, [user, authLoading]);

  const fetchData = async () => {
    // Fetch all profiles (admin RLS allows this)
    const { data: profilesData } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (profilesData) setProfiles(profilesData as UserProfile[]);

    // Fetch all checkins
    const { data: checkinsData } = await supabase
      .from('daily_checkins')
      .select('*');

    if (checkinsData) {
      const map: Record<string, CheckinSummary> = {};
      (checkinsData as any[]).forEach((c) => {
        if (!map[c.user_id]) {
          map[c.user_id] = { user_id: c.user_id, total_checkins: 0, workouts_done: 0, diets_followed: 0 };
        }
        map[c.user_id].total_checkins++;
        if (c.workout_completed) map[c.user_id].workouts_done++;
        if (c.diet_followed) map[c.user_id].diets_followed++;
      });
      setCheckinMap(map);
    }
  };

  if (authLoading || checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-medium">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Monitor all users and their progress</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold text-foreground">{profiles.length}</p>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3">
                <Activity className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {Object.values(checkinMap).reduce((sum, c) => sum + c.total_checkins, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Check-ins</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {Object.values(checkinMap).reduce((sum, c) => sum + c.workouts_done, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">Workouts Completed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-xl font-display font-semibold text-foreground">All Users</h2>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Age</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead>Goal</TableHead>
                  <TableHead>Budget</TableHead>
                  <TableHead>Check-ins</TableHead>
                  <TableHead>Workouts</TableHead>
                  <TableHead>Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {profiles.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center text-muted-foreground py-8">
                      No users found
                    </TableCell>
                  </TableRow>
                ) : (
                  profiles.map((p) => {
                    const stats = checkinMap[p.user_id];
                    return (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{p.full_name}</TableCell>
                        <TableCell>{p.age}</TableCell>
                        <TableCell className="capitalize">{p.gender}</TableCell>
                        <TableCell>{p.weight} kg</TableCell>
                        <TableCell>
                          <Badge variant={p.goal === 'weight_loss' ? 'destructive' : 'default'}>
                            {p.goal === 'weight_loss' ? 'Lose' : 'Gain'}
                          </Badge>
                        </TableCell>
                        <TableCell className="capitalize">{p.diet_budget}</TableCell>
                        <TableCell>{stats?.total_checkins || 0}</TableCell>
                        <TableCell>{stats?.workouts_done || 0}</TableCell>
                        <TableCell>{new Date(p.created_at).toLocaleDateString()}</TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
