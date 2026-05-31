"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { requests } from "@/lib/mock-data";
import { Check, X, Filter } from "lucide-react";

export default function Approvals() {
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Approval Center</h2>
          <p className="text-slate-500 mt-1">Review and manage warehouse operational requests.</p>
        </div>
        <Button variant="outline" className="text-slate-600">
          <Filter className="w-4 h-4 mr-2" /> Filter Requests
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Requests</CardTitle>
          <CardDescription>Requests requiring your authorization before automation execution.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Request ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Requested By</TableHead>
                  <TableHead>Created Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="font-mono text-xs font-medium text-blue-600">{req.id}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-slate-600 font-normal">
                        {req.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium text-slate-900">{req.requestedBy}</TableCell>
                    <TableCell className="text-slate-500">{req.date}</TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={
                          req.status === 'Approved'
                            ? 'bg-green-100 text-green-700 hover:bg-green-100'
                            : req.status === 'Rejected'
                            ? 'bg-red-100 text-red-700 hover:bg-red-100'
                            : 'bg-orange-100 text-orange-700 hover:bg-orange-100'
                        }
                      >
                        {req.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {req.status === 'Pending' ? (
                        <div className="flex justify-end gap-2">
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200">
                            <span className="sr-only">Approve</span>
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200">
                            <span className="sr-only">Reject</span>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <span className="text-sm text-slate-400 italic">Actioned</span>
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
