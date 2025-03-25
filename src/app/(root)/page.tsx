import BenefitsGrid from "@/components/benefitsGrid/BenefitsGrid";
import BMICalculator from "@/components/bmiCalculator/BMICalculator";
import Container from "@/components/containerProps/Container";
import FeedbackForm from "@/components/feedbackForum/FeedbackForum";
import Hero from "@/components/hero/Hero";
import HeroSection from "@/components/heroTextChanger/HeroTextChanger";
import HowItWorks from "@/components/howItWorks/HowItWorks";
import ProblemCTA from "@/components/problemCTA/ProblemCTA";
import Table from "@/components/table/Table";
import TableTitleDate from "@/components/tableTitleDate/TableTitleDate";
import ThemeToggle from "@/components/themeToggleDark/ThemeToggle";


export default function Home() {
  return (
    <div className="flex justify-center flex-col gap-1 min-h-screen ">
      <Container>
        <Hero />
        <TableTitleDate />
        <ThemeToggle />
        <Table />
        <BMICalculator />
        <ProblemCTA />
        <HowItWorks />
        <BenefitsGrid />
        <FeedbackForm />
        <HeroSection />
      </Container>
    </div>
  );
}
