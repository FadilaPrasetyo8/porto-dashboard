"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { activityLogs } from "@/lib/mock-data";
import { Activity, AlertTriangle, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ActivityLogs() {
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Activity Logs</h2>
          <p className="text-slate-500 mt-1">Timeline of all system events and user actions.</p>
        </div>
        <Button variant="outline" className="text-slate-600">
          <Download className="w-4 h-4 mr-2" /> Export Logs
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>System & User Timeline</CardTitle>
          <CardDescription>Comprehensive audit trail of warehouse operations.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative border-l border-slate-200 ml-3 md:ml-4 space-y-8 pb-4">
            {activityLogs.map((log) => (
              <div key={log.id} className="relative pl-6 md:pl-8">
                {/* Timeline dot */}
                <div className="absolute left-[-5px] top-1.5 flex h-2.5 w-2.5 rounded-full bg-slate-300 ring-4 ring-white" />
                
                <div className="flex flex-col sm:flex-row sm:items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {log.type === 'alert' ? (
                        <AlertTriangle className="w-4 h-4 text-orange-500" />
                      ) : log.type === 'system' ? (
                        <Activity className="w-4 h-4 text-blue-500" />
                      ) : (
                        <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-600">
                          {log.user.charAt(0)}
                        </div>
                      )}
                      <span className="font-medium text-sm text-slate-900">{log.user}</span>
                      <span className="text-xs text-slate-400">&bull; {log.time}</span>
                    </div>
                    <p className="text-sm text-slate-600">{log.action}</p>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Older logs simulation */}
            <div className="relative pl-6 md:pl-8 opacity-50">
              <div className="absolute left-[-5px] top-1.5 flex h-2.5 w-2.5 rounded-full bg-slate-200 ring-4 ring-white" />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-blue-400" />
                  <span className="font-medium text-sm text-slate-500">System</span>
                  <span className="text-xs text-slate-400">&bull; Yesterday</span>
                </div>
                <p className="text-sm text-slate-500">Daily inventory sync completed.</p>
              </div>
            </div>
            
             <div className="relative pl-6 md:pl-8 opacity-50">
              <div className="absolute left-[-5px] top-1.5 flex h-2.5 w-2.5 rounded-full bg-slate-200 ring-4 ring-white" />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-4 h-4 rounded-full bg-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-400">
                    A
                  </div>
                  <span className="font-medium text-sm text-slate-500">Admin</span>
                  <span className="text-xs text-slate-400">&bull; Yesterday</span>
                </div>
                <p className="text-sm text-slate-500">Updated permissions for role: Operator.</p>
              </div>
            </div>

          </div>
        </CardContent>
      </Card>
    </div>
  );
}
