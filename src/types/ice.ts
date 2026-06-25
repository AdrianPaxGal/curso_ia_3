export type IceValues = {
  impact: number;
  confidence: number;
  effort: number;
};

export type IceValidationResult = {
  isValid: boolean;
  errors: string[];
};
