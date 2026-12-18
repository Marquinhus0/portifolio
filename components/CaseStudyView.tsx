import dynamic from "next/dynamic";
import { CaseStudy } from "@/types";
import AuthorialCaseExecutiveDossier from "./AuthorialCaseExecutiveDossier";

function CaseStudyLoadingSkeleton() {
  return (
    <div
      className="min-h-screen bg-[#0B100E] border-b border-[#24302B] animate-pulse"
      aria-busy="true"
      aria-label="Carregando estudo de caso"
    >
      <div className="border-b border-[#24302B] bg-[#121A17] h-12" />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-14 pb-20 space-y-6">
        <div className="h-4 w-48 bg-[#1E2925] rounded-sm" />
        <div className="h-12 w-3/4 bg-[#1E2925] rounded-sm" />
        <div className="h-6 w-2/3 bg-[#1E2925] rounded-sm" />
        <div className="mt-14 h-[420px] w-full bg-[#121A17] border border-[#24302B] rounded-sm" />
      </div>
    </div>
  );
}

const PulseCaseStudy = dynamic(() => import("./PulseCaseStudy"), {
  loading: () => <CaseStudyLoadingSkeleton />,
});

const FrameInteractiveVideoCaseStudy = dynamic(
  () => import("./FrameInteractiveVideoCaseStudy"),
  { loading: () => <CaseStudyLoadingSkeleton /> }
);

const FlowInternalCrmCaseStudy = dynamic(
  () => import("./FlowInternalCrmCaseStudy"),
  { loading: () => <CaseStudyLoadingSkeleton /> }
);

const SupplyHubCaseStudy = dynamic(() => import("./SupplyHubCaseStudy"), {
  loading: () => <CaseStudyLoadingSkeleton />,
});

const PecaCertaCaseStudy = dynamic(() => import("./PecaCertaCaseStudy"), {
  loading: () => <CaseStudyLoadingSkeleton />,
});

const ErpEnterpriseCaseStudy = dynamic(
  () => import("./ErpEnterpriseCaseStudy"),
  { loading: () => <CaseStudyLoadingSkeleton /> }
);

interface CaseStudyViewProps {
  caseStudy: CaseStudy;
  nextCase: CaseStudy;
  prevCase: CaseStudy;
}

export default function CaseStudyView({
  caseStudy,
  nextCase,
  prevCase,
}: CaseStudyViewProps) {
  switch (caseStudy.slug) {
    case "erp-enterprise-redesign":
      return (
        <ErpEnterpriseCaseStudy
          caseStudy={caseStudy}
          nextCase={nextCase}
          prevCase={prevCase}
        />
      );
    case "peca-certa-mobile-b2b":
      return (
        <PecaCertaCaseStudy
          caseStudy={caseStudy}
          nextCase={nextCase}
          prevCase={prevCase}
        />
      );
    case "flow-crm-b2b":
      return (
        <div>
          <AuthorialCaseExecutiveDossier
            caseStudy={caseStudy}
            nextCase={nextCase}
            prevCase={prevCase}
          />
          <FlowInternalCrmCaseStudy
            caseStudy={caseStudy}
            nextCase={nextCase}
            prevCase={prevCase}
          />
        </div>
      );
    case "frame-interactive-video":
      return (
        <FrameInteractiveVideoCaseStudy
          caseStudy={caseStudy}
          nextCase={nextCase}
          prevCase={prevCase}
        />
      );
    case "supplyhub-procurement-b2b":
      return (
        <div>
          <AuthorialCaseExecutiveDossier
            caseStudy={caseStudy}
            nextCase={nextCase}
            prevCase={prevCase}
          />
          <SupplyHubCaseStudy
            caseStudy={caseStudy}
            nextCase={nextCase}
            prevCase={prevCase}
          />
        </div>
      );
    default:
      return (
        <PulseCaseStudy
          caseStudy={caseStudy}
          nextCase={nextCase}
          prevCase={prevCase}
        />
      );
  }
}
