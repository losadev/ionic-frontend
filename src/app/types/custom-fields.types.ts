export interface CustomField {
  active: number;
  created_at: number;
  field_type: string;
  id: number;
  name: string;
  options: Option[] | null;
  required: number;
  updated_at: number | null;
}

export interface Option {
  id: string;
  name: string;
}

export interface CustomFieldsResponse {
  success: boolean;
  data: {
    custom_fields: CustomField[]
  }
}