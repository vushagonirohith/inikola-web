import ProductLayout from "@/components/products/ProductLayout";

export default function EvalSeaPage() {
  return (
    <ProductLayout
      eyebrow="EdTech • Academic Workflows"
      title="EvalSea"
      subtitle="AI for Education Institutions"
      summary="EvalSea is an AI-powered academic support platform designed for colleges and universities. It supports faculty, students, and administrators by assisting academic workflows and providing data-driven insights into learning outcomes."
      problem="Academic workflows consume significant time — from assignment creation to evaluation and tracking learning outcomes. EvalSea reduces manual effort while improving consistency and institutional insight."
      forWho={[
        "Faculty members managing assignments and evaluation",
        "Students needing personalized academic guidance",
        "Administrators planning based on learning outcomes",
        "Institutions aiming for improved academic efficiency",
      ]}
      capabilities={[
        "AI-assisted assignment creation",
        "Automated evaluation and grading support",
        "Student performance tracking and analysis",
        "Personalized academic guidance for students",
        "Institution-level academic insights",
        "Workflow automation with transparency",
      ]}
      workflow={[
        {
          title: "Create academic tasks",
          desc: "Assists faculty in creating assignments with structure and clarity.",
        },
        {
          title: "Support evaluation",
          desc: "Helps with grading support and evaluation consistency (human-controlled).",
        },
        {
          title: "Track outcomes",
          desc: "Analyzes student performance and learning outcomes over time.",
        },
        {
          title: "Guide and improve",
          desc: "Provides guidance and insights to improve learning effectiveness.",
        },
      ]}
      direction={[
        "More institution-specific customization",
        "Stronger analytics dashboards for outcome planning",
        "Better student guidance workflows",
        "Improved reliability under large-scale usage",
      ]}
      externalLabel="Visit EvalSea website"
      externalUrl="https://your-evalsea-website.com"
    />
  );
}
