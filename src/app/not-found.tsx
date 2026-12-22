import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { EggyBrandMark } from "@/components/eggy-brand-mark"
import { ArrowLeftIcon } from "lucide-react"

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background p-6">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="items-center gap-3">
          <EggyBrandMark size="md" />
          <Badge variant="outline" className="font-mono">
            404
          </Badge>
          <CardTitle className="font-heading text-xl">
            Documentation Page Not Found
          </CardTitle>
          <CardDescription>
            The requested documentation route does not exist or was moved.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Button nativeButton={false} render={<Link href="/" />}>
            <ArrowLeftIcon data-icon="inline-start" />
            Return to Eggy Docs
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
