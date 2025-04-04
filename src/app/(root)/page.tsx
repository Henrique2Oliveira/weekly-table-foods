import BenefitsGrid from "@/components/benefitsGrid/BenefitsGrid";
import BMICalculator from "@/components/bmiCalculator/BMICalculator";
import Container from "@/components/containerProps/Container";
import FeedbackForm from "@/components/feedbackForum/FeedbackForum";
import Hero from "@/components/hero/Hero";
import HowItWorks from "@/components/howItWorks/HowItWorks";
// import HeroSection from "@/components/heroTextChanger/HeroTextChanger";

import ProblemCTA from "@/components/problemCTA/ProblemCTA";
import Table from "@/components/table/Table";
import TableTitleDate from "@/components/tableTitleDate/TableTitleDate";

export default function Home() {
  return (
    <div className="flex justify-center flex-col gap-1 min-h-screen ">
      <Container>
        <Hero />
        <BMICalculator />
        <TableTitleDate />
        <Table />

        <ProblemCTA />
        <BenefitsGrid />
        <HowItWorks />
        <FeedbackForm />
        {/* <HeroSection /> */}
      </Container>
    </div>
  );
}
