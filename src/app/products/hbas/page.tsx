import ProductLayout from "@/components/products/ProductLayout";

export default function HBASPage() {
  return (
    <ProductLayout
      eyebrow="Smart Living • Behavioral Intelligence"
      title="HBAS"
      subtitle="Home Behavioural Automation System"
      summary="HBAS is an AI-driven home automation system that learns from behavioral patterns inside a home. Instead of relying only on manual commands, it adapts to routines, preferences, and context to create a comfortable, personalized living experience."
      problem="Most home automation remains rule-based and manual. HBAS solves this by learning routines and contextual signals so the home responds naturally to real needs — without constant user input."
      forWho={[
        "Homes that want comfort without manual setup overload",
        "Individuals/families with different preferences",
        "Smart-living environments that require context awareness",
      ]}
      capabilities={[
        "Behavioral pattern learning and prediction",
        "Automated control of lighting, climate, appliances",
        "Personalized settings per individual",
        "Context-aware automation (time/activity/environment)",
        "Continuous improvement through learning models",
        "Reliable automation with user control",
      ]}
      workflow={[
        {
          title: "Observe & learn routines",
          desc: "Learns patterns from daily activity signals and preferences over time.",
        },
        {
          title: "Predict intent and context",
          desc: "Uses context like time, environment, and activity to anticipate needs.",
        },
        {
          title: "Automate smoothly",
          desc: "Adjusts lighting/climate/appliances in a non-intrusive, natural way.",
        },
        {
          title: "Improve continuously",
          desc: "Refines behavior models while maintaining transparency and control.",
        },
      ]}
      direction={[
        "Richer multi-user personalization and conflict resolution",
        "More explainable automation recommendations",
        "Stronger privacy controls and local-first options",
        "Integration with additional smart home ecosystems",
      ]}
    />
  );
}
