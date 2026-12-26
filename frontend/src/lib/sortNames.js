// A-Z ignoring capital letters, with numbers in order ("Client 2" before "Client 10")
export const compareNames = (a, b) =>
  String(a || "").trim().localeCompare(String(b || "").trim(), undefined, { numeric: true, sensitivity: "base" });