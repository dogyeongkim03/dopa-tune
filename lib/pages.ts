export type PageIntro = {
  title: string;
  description: string;
};

export const pageIntros = {
  home: {
    title: "Tune your focus before the work begins.",
    description:
      "Dopa Tune will help translate mood color and state text into a calm focus recommendation workflow.",
  },
  checkIn: {
    title: "State Check-In",
    description:
      "A future input flow for mood color, current state, and focus intent will live here.",
  },
  analysis: {
    title: "Focus Analysis",
    description:
      "Stress level, dopamine overload, and focus readiness summaries will appear on this page.",
  },
  session: {
    title: "Focus Session",
    description:
      "This area will host the guided focus timer and tailored sound session experience.",
  },
  feedback: {
    title: "Session Feedback",
    description:
      "After a focus session, users will be able to record how the recommendation worked for them.",
  },
  report: {
    title: "Report Dashboard",
    description:
      "Longer-term check-in trends and session insights will be collected in this dashboard.",
  },
} satisfies Record<string, PageIntro>;
