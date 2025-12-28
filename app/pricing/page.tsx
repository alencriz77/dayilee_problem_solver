import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl w-full">

        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">Monthly</h2>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold mb-4">₹99 / month</p>
            <Button className="w-full">Upgrade</Button>
          </CardContent>
        </Card>

        <Card className="border-orange-500">
          <CardHeader>
            <h2 className="text-xl font-semibold">Yearly</h2>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold mb-2">₹799 / year</p>
            <p className="text-sm text-orange-400 mb-4">
              Limited launch offer
            </p>
            <Button className="w-full">Upgrade</Button>
          </CardContent>
        </Card>

      </div>
    </main>
  );
}
