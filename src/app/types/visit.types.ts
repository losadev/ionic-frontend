export type Visit = {
  id: number;
  site_id: number;
  username: string;
  surname: string;
  license_plate : string;
  reason: string;
  data?: [];
  signature: Blob;  
  rgpd: boolean;
  created_at: number;
}

export interface VisitResponse {
  success: boolean,
  data: Visit
}