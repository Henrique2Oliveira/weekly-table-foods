import BMICalculator from "@/components/bmiCalculator/BMICalculator";
import Container from "@/components/containerProps/Container";
import FeedbackForm from "@/components/feedbackForum/FeedbackForum";
import Hero from "@/components/hero/Hero";
import HeroSection from "@/components/heroTextChanger/HeroTextChanger";
import Table from "@/components/table/Table";
import TableTitleDate from "@/components/tableTitleDate/TableTitleDate";
import Script from "next/script";
export default function Home() {
  return (
    <div className="flex justify-center flex-col gap-1 min-h-screen ">
      <Container>
        <Hero />
        <TableTitleDate />
        <Table />
        <BMICalculator />
        <FeedbackForm />
        <HeroSection />

        {/* Hotjar Script */}
        <Script
          id="hotjar-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(h,o,t,j,a,r){
                  h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                  h._hjSettings={hjid:5346635,hjsv:6};
                  a=o.getElementsByTagName('head')[0];
                  r=o.createElement('script');r.async=1;
                  r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                  a.appendChild(r);
              })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
            `,
          }}
        />

      </Container>
    </div>
  );
}
