import ProductLayout from "@/components/products/ProductLayout";

export default function PostingExpertPage() {
  return (
    <ProductLayout
      eyebrow="Business Automation • Digital Marketing"
      title="PostingExpert"
      subtitle="AI Marketing & Social Media Automation"
      summary="PostingExpert helps businesses maintain a consistent, professional digital presence by automating content creation and social media publishing with AI-driven creative tools."
      problem="Consistent marketing requires time, creative effort, and scheduling discipline. PostingExpert simplifies the content pipeline while keeping brand identity and quality consistent."
      forWho={[
        "Small to mid-size businesses scaling content",
        "Brands that need consistency across platforms",
        "Teams that want automation without losing creativity",
      ]}
      capabilities={[
        "AI-generated visual and written marketing content",
        "Brand-style learning and consistency",
        "Automated scheduling and posting",
        "Engagement analysis and performance insights",
        "Campaign optimization recommendations",
        "Workflow automation with human control",
      ]}
      workflow={[
        {
          title: "Understand the brand",
          desc: "Learns brand style, tone, and content goals to maintain consistency.",
        },
        {
          title: "Generate content",
          desc: "Creates visuals + copy aligned with the brand and campaign intent.",
        },
        {
          title: "Schedule and publish",
          desc: "Automates posting schedules across platforms (based on your setup).",
        },
        {
          title: "Measure and improve",
          desc: "Provides engagement insights and recommendations for optimization.",
        },
      ]}
      direction={[
        "More adaptive image generation by business type",
        "Smarter campaign-level planning and iteration",
        "Expanded platform integrations and analytics",
        "More stable feedback + quality control loops",
      ]}
      externalLabel="Visit PostingExpert website"
      externalUrl="https://your-postingexpert-website.com"
    />
  );
}
