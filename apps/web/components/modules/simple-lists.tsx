import { GRIEVANCES, AUDIT, WAGE_RATES, CONTRACTOR, PROJECT, SITE } from "@/lib/mock-data"
import { MoneyText } from "@/components/money-text"
import { StatusBadge } from "@/components/status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function GrievanceList() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>From</TableHead>
          <TableHead>Subject</TableHead>
          <TableHead>Age</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {GRIEVANCES.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.from}</TableCell>
            <TableCell>{row.subject}</TableCell>
            <TableCell>{row.ageDays} day</TableCell>
            <TableCell>
              <StatusBadge value={row.status} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function AuditList() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>When</TableHead>
          <TableHead>Action</TableHead>
          <TableHead>Entity</TableHead>
          <TableHead>Actor</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {AUDIT.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="font-mono text-xs">{row.at}</TableCell>
            <TableCell>{row.action}</TableCell>
            <TableCell>{row.entity}</TableCell>
            <TableCell>{row.actor}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function WageRatesTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>State</TableHead>
          <TableHead>Zone</TableHead>
          <TableHead>Skill</TableHead>
          <TableHead>Monthly minimum</TableHead>
          <TableHead>Source</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {WAGE_RATES.map((row) => (
          <TableRow key={row.skillCategory}>
            <TableCell>{row.state}</TableCell>
            <TableCell>{row.zone}</TableCell>
            <TableCell>{row.skillCategory.replaceAll("_", " ")}</TableCell>
            <TableCell>
              <MoneyText paise={row.monthlyMinPaise} />
            </TableCell>
            <TableCell className="text-xs">{row.source}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function ContractorCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{CONTRACTOR.legalName}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1 text-sm">
        <p>PAN {CONTRACTOR.panMasked}</p>
        <p>GSTIN {CONTRACTOR.gstin}</p>
        <p>
          Licence {CONTRACTOR.licenceNo} · valid to {CONTRACTOR.licenceValidTo}
        </p>
        <p>Worker limit {CONTRACTOR.workerLimit}</p>
      </CardContent>
    </Card>
  )
}

export function ProjectCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {PROJECT.code} · {PROJECT.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-1 text-sm">
        <p>
          {PROJECT.state}, {PROJECT.district}
        </p>
        <p>
          Site {SITE.name} · wage zone {SITE.wageZone} · geofence {SITE.geofenceM}{" "}
          m
        </p>
      </CardContent>
    </Card>
  )
}

export function AssessmentList() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Worker</TableHead>
          <TableHead>Trade</TableHead>
          <TableHead>Oral / picture</TableHead>
          <TableHead>Practical</TableHead>
          <TableHead>Suggested category</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Imran Ali</TableCell>
          <TableCell>electrician</TableCell>
          <TableCell>62</TableCell>
          <TableCell>Pending</TableCell>
          <TableCell>Assessor confirms — AI never sets this alone</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
