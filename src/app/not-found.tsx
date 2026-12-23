import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { EggyBrandMark } from "@/components/eggy-brand-mark"
import { SiteLegalFooter } from "@/components/site-legal-footer"
import { resolveRuntimeStageLabel } from "@/lib/site-config"
import { ArrowLeftIcon } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <main className="flex flex-1 items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="gap-3">
            <div className="flex items-center gap-2.5">
              <EggyBrandMark size="md" />
              <Badge variant="outline" className="font-mono">
                404
              </Badge>
            </div>
            <CardTitle className="font-heading text-xl">
              Documentation Page Not Found
            </CardTitle>
            <CardDescription>
              The requested documentation route does not exist or was moved.
            </CardDescription>
          </CardHeader>
          <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/" />}
            >
              <ArrowLeftIcon data-icon="inline-start" />
              Return to Eggy Docs
            </Button>
          </CardFooter>
        </Card>
      </main>
      <SiteLegalFooter stage={resolveRuntimeStageLabel()} />
    </div>
  )
}
