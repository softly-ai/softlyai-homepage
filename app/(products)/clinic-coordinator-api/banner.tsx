import { Button } from "@/components/ui/button";

interface BannerProps {}

export function Banner(props: BannerProps) {
  return (
    <div className="relative">
      <div className="spacer h-24" />
      <section className="container space-y-8">
        <div className="text-group space-y-4 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight">
            Build in-app <br />
            AI Clinic Coordinator
          </h2>
          <p className="tracking-tight">
            온라인 의료 서비스를 위한 AI 코디네이터
          </p>
        </div>
        <div className="button-group flex justify-center">
          <Button>Request a demo</Button>
        </div>
      </section>
      <div className="spacer h-24" />
    </div>
  );
}
