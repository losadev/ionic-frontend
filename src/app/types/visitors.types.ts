export interface Visitor {
  username: string;
  surname: string;
}

export interface VisitorResponse {
  success: boolean;
  data: Visitor
}