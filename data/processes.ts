interface Process {
    step: string
    title: string
    description: string
}

export const processes: Process[] = [
    {
      step: "01",
      title: "Discovery",
      description:
        "We dive deep into understanding your business needs and project requirements.",
    },
    {
      step: "02",
      title: "Planning",
      description:
        "Strategic planning and architecture design to ensure project success.",
    },
    {
      step: "03",
      title: "Development",
      description:
        "Agile development process with regular updates and feedback loops.",
    },
    {
      step: "04",
      title: "Testing",
      description:
        "Comprehensive testing to ensure quality and performance standards.",
    },
    {
      step: "05",
      title: "Deployment",
      description:
        "Smooth deployment and launch with ongoing support and maintenance.",
    },
  ];