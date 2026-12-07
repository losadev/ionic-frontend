import {CustomField} from "./custom-fields.types"
import {Site} from "./site.types"
import {Visitor} from "./visitors.types"

export interface DepsResponse {
  success: boolean,
  data: {
    custom_fields: CustomField[],
    visitor: Visitor,
    site: Site
  }
}