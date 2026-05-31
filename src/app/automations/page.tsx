"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { jobs } from "@/lib/mock-data";
import { Play, Square, Activity, Clock, AlertCircle, CheckCircle2 } from "lucide-react";

export default function AutomationJobs() {
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Automation Jobs</h2>
          <p className="text-slate-500 mt-1">Monitor and manage warehouse automation execution and queues.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
          <Play className="w-4 h-4 mr-2 fill-current" /> Run Manual Job
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-slate-50 border-none shadow-none">
          <CardContent className="p-4 flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-4">
              <Activity className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Running</p>
              <p className="text-2xl font-bold text-slate-900">{jobs.filter(j => j.status === 'Running').length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-none shadow-none">
          <CardContent className="p-4 flex items-center">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center mr-4">
              <Clock className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Queued (Pending)</p>
              <p className="text-2xl font-bold text-slate-900">{jobs.filter(j => j.status === 'Pending').length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-none shadow-none">
          <CardContent className="p-4 flex items-center">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-4">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Success (Today)</p>
              <p className="text-2xl font-bold text-slate-900">{jobs.filter(j => j.status === 'Success').length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 border-none shadow-none">
          <CardContent className="p-4 flex items-center">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mr-4">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Failed (Today)</p>
              <p className="text-2xl font-bold text-slate-900">{jobs.filter(j => j.status === 'Failed').length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Job Execution Queue</CardTitle>
          <CardDescription>Real-time status of all automation scripts.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[30%]">Progress</TableHead>
                  <TableHead>Execution Logs</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell className="font-mono text-xs font-medium text-slate-600">{job.id}</TableCell>
                    <TableCell className="font-medium text-slate-900">{job.name}</TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={
                          job.status === 'Success'
                            ? 'bg-green-100 text-green-700 hover:bg-green-100'
                            : job.status === 'Failed'
                            ? 'bg-red-100 text-red-700 hover:bg-red-100'
                            : job.status === 'Running'
                            ? 'bg-blue-100 text-blue-700 hover:bg-blue-100'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-100'
                        }
                      >
                        {job.status === 'Running' && <Activity className="w-3 h-3 mr-1 animate-pulse" />}
                        {job.status === 'Pending' && <Clock className="w-3 h-3 mr-1" />}
                        {job.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              job.status === 'Failed' ? 'bg-red-500' : job.status === 'Success' ? 'bg-green-500' : 'bg-blue-500'
                            }`}
                            style={{ width: `${job.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500 font-medium min-w-[3ch]">{job.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-slate-500 max-w-[200px] truncate" title={job.logs}>
                      <span className={job.status === 'Failed' ? 'text-red-500 font-medium' : ''}>
                        {job.logs}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      {job.status === 'Running' && (
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50">
                          <Square className="h-4 w-4 fill-current" />
                        </Button>
                      )}
                      {(job.status === 'Failed' || job.status === 'Success') && (
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-slate-400 hover:text-blue-600 hover:bg-blue-50">
                          <Play className="h-4 w-4 fill-current" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
