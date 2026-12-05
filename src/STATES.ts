export interface State {
  name: string;
  /** 2-letter code, e.g. "MH" */
  code: string;
  capital: string;
  type: "state" | "ut";
}

/**
 * All 28 states and 8 union territories of India.
 *
 * @example
 *   STATES.length // 36
 *   STATES.find(s => s.code === "MH") // { name: "Maharashtra", code: "MH", capital: "Mumbai", type: "state" }
 */
export const STATES: State[] = [
  { name: "Andhra Pradesh", code: "AP", capital: "Amaravati", type: "state" },
  { name: "Arunachal Pradesh", code: "AR", capital: "Itanagar", type: "state" },
  { name: "Assam", code: "AS", capital: "Dispur", type: "state" },
  { name: "Bihar", code: "BR", capital: "Patna", type: "state" },
  { name: "Chhattisgarh", code: "CG", capital: "Raipur", type: "state" },
  { name: "Goa", code: "GA", capital: "Panaji", type: "state" },
  { name: "Gujarat", code: "GJ", capital: "Gandhinagar", type: "state" },
  { name: "Haryana", code: "HR", capital: "Chandigarh", type: "state" },
  { name: "Himachal Pradesh", code: "HP", capital: "Shimla", type: "state" },
  { name: "Jharkhand", code: "JH", capital: "Ranchi", type: "state" },
  { name: "Karnataka", code: "KA", capital: "Bengaluru", type: "state" },
  { name: "Kerala", code: "KL", capital: "Thiruvananthapuram", type: "state" },
  { name: "Madhya Pradesh", code: "MP", capital: "Bhopal", type: "state" },
  { name: "Maharashtra", code: "MH", capital: "Mumbai", type: "state" },
  { name: "Manipur", code: "MN", capital: "Imphal", type: "state" },
  { name: "Meghalaya", code: "ML", capital: "Shillong", type: "state" },
  { name: "Mizoram", code: "MZ", capital: "Aizawl", type: "state" },
  { name: "Nagaland", code: "NL", capital: "Kohima", type: "state" },
  { name: "Odisha", code: "OD", capital: "Bhubaneswar", type: "state" },
  { name: "Punjab", code: "PB", capital: "Chandigarh", type: "state" },
  { name: "Rajasthan", code: "RJ", capital: "Jaipur", type: "state" },
  { name: "Sikkim", code: "SK", capital: "Gangtok", type: "state" },
  { name: "Tamil Nadu", code: "TN", capital: "Chennai", type: "state" },
  { name: "Telangana", code: "TG", capital: "Hyderabad", type: "state" },
  { name: "Tripura", code: "TR", capital: "Agartala", type: "state" },
  { name: "Uttar Pradesh", code: "UP", capital: "Lucknow", type: "state" },
  { name: "Uttarakhand", code: "UK", capital: "Dehradun", type: "state" },
  { name: "West Bengal", code: "WB", capital: "Kolkata", type: "state" },
  { name: "Andaman and Nicobar Islands", code: "AN", capital: "Sri Vijaya Puram", type: "ut" },
  { name: "Chandigarh", code: "CH", capital: "Chandigarh", type: "ut" },
  { name: "Dadra and Nagar Haveli and Daman and Diu", code: "DH", capital: "Daman", type: "ut" },
  { name: "Delhi", code: "DL", capital: "New Delhi", type: "ut" },
  { name: "Jammu and Kashmir", code: "JK", capital: "Srinagar (summer), Jammu (winter)", type: "ut" },
  { name: "Ladakh", code: "LA", capital: "Leh", type: "ut" },
  { name: "Lakshadweep", code: "LD", capital: "Kavaratti", type: "ut" },
  { name: "Puducherry", code: "PY", capital: "Puducherry", type: "ut" },
];
