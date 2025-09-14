
export const cspmData = {
  cloudAccounts: [
    { name: "Connected", value: 120 },
    { name: "Not Connected", value: 30 }
  ],
  riskAssessment: [
    { name: "Failed", value: 40 },
    { name: "Warning", value: 20 },
    { name: "Not Available", value: 10 },
    { name: "Passed", value: 80 }
  ]
};

export const cwppData = {
  namespaceAlerts: [
    { name: "Namespace A", alerts: 50 },
    { name: "Namespace B", alerts: 40 },
    { name: "Namespace C", alerts: 30 },
    { name: "Namespace D", alerts: 25 },
    { name: "Namespace E", alerts: 15 }
  ],
  workloadAlerts: [
    { name: "Workload A", alerts: 60 },
    { name: "Workload B", alerts: 45 },
    { name: "Workload C", alerts: 35 },
    { name: "Workload D", alerts: 20 },
    { name: "Workload E", alerts: 10 }
  ]
};

export const registryData = {
  imageRisk: [
    { name: "High Risk", value: 25 },
    { name: "Medium Risk", value: 40 },
    { name: "Low Risk", value: 60 }
  ],
  imageSecurityIssues: [
    { name: "Critical", value: 15 },
    { name: "High", value: 30 },
    { name: "Medium", value: 45 },
    { name: "Low", value: 50 }
  ]
};
